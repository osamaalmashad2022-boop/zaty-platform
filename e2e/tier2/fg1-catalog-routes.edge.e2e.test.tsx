import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExamClient } from '@/app/_components/ExamClient';
import { HomeClient, type HomeUnitSummary } from '@/app/_components/HomeClient';
import { ReviewClient } from '@/app/_components/ReviewClient';
import LessonPage from '@/app/lesson/[lessonId]/page';
import StationPage from '@/app/station/[stationId]/page';
import StationQuizPage from '@/app/station/[stationId]/quiz/page';
import { getAllUnits, getLessonById } from '@/content';
import { ACTIVE_COURSE_STORAGE_KEY } from '@/content/catalog';
import { db } from '@/lib/storage/db';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';

function summarizeForHome(courseId: 'prep3-term1' | 'prep3-term2'): HomeUnitSummary[] {
  return getAllUnits(courseId).map((u) => ({
    id: u.id,
    number: u.number,
    title: u.title,
    description: u.description,
    textbookPages: u.textbookPages,
    stations: u.stations.map((s) => ({
      id: s.id,
      number: s.number,
      title: s.title,
      description: s.description,
      access: s.access,
      status: s.status,
      quizCount: s.quizBank.length,
      flashcardsCount: s.flashcards.length,
      lessons: s.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        durationMin: l.durationMin,
      })),
    })),
  }));
}

describe('Tier 2 — FG1 Edge: Catalog, Routes & Term 1 / Term 2 Boundaries', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    vi.useRealTimers();
    await cleanupBrowserState();
  });

  it('T2.1.1: StationPage and StationQuizPage throw Next notFound() on unknown stationId (station-999)', async () => {
    await expect(
      StationPage({ params: Promise.resolve({ stationId: 'station-999' }) }),
    ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');

    await expect(
      StationQuizPage({ params: Promise.resolve({ stationId: 'station-999' }) }),
    ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
  });

  it('T2.1.2: LessonPage resolves both dot (11.1) and hyphen (11-1) IDs and throws notFound() on 99.9', async () => {
    expect(getLessonById('11.1')?.id).toBe('11.1');
    expect(getLessonById('11-1')?.id).toBe('11.1');

    const hyphenEl = await LessonPage({ params: Promise.resolve({ lessonId: '11-1' }) });
    render(hyphenEl);
    await waitFor(() => {
      expect(screen.getByText(/البطاقة 1 من/)).toBeInTheDocument();
    });

    await expect(
      LessonPage({ params: Promise.resolve({ lessonId: '99.9' }) }),
    ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
  });

  it('T2.1.3: ExamClient disables start when all stations are deselected and filters down to 1 station cleanly', async () => {
    render(
      <ExamClient
        stations={[
          {
            id: 'station-1',
            number: 1,
            title: 'المحطة الأولى',
            termId: 'prep3-term1',
            packId: 'prep3-term1',
            lessons: [{ id: '1.1', title: 'درس 1' }],
          },
        ]}
        quizPool={[
          {
            id: 'edge-q1',
            stationId: 'station-1',
            microLessonId: '1.1',
            kind: 'mcq',
            question: 'سؤال وحيد',
            options: [
              { id: 'a', text: 'إجابة أ', isCorrect: true, feedback: 'إجابة صحيحة تمامًا وممتازة' },
              { id: 'b', text: 'إجابة ب', isCorrect: false, feedback: 'إجابة غير دقيقة حاول مرة أخرى' },
            ],
            explanation: 'تفسير واضح ومكتمل للسؤال الوحيد',
          },
        ]}
      />,
    );

    const startBtn = await screen.findByRole('button', { name: /ابدأ الامتحان/ });
    expect(startBtn).toBeEnabled();

    const stationBtn = screen.getByRole('button', { name: /المحطة 1: المحطة الأولى/ });
    fireEvent.click(stationBtn);
    expect(startBtn).toBeDisabled();

    fireEvent.click(stationBtn);
    expect(startBtn).toBeEnabled();
  });

  it('T2.1.4: ReviewClient handles empty flashcard pool and empty localStorage gracefully', async () => {
    render(
      <ReviewClient
        flashcards={[]}
        stations={[
          { id: 'station-1', number: 1, title: 'المحطة 1', termId: 'prep3-term1' },
          { id: 'station-2', number: 2, title: 'المحطة 2', termId: 'prep3-term1' },
        ]}
      />,
    );

    expect(await screen.findByText('كل المحطات (0)')).toBeInTheDocument();
    expect(screen.getByText('لا توجد بطاقات متاحة لهذه المحطة حاليًا.')).toBeInTheDocument();
  });

  it('T2.1.5: HomeClient with unitsByCourse-only falls back safely to prep3-term1 on invalid course and switches cleanly to Term 2', async () => {
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'unknown-corrupt-course-id');
    const unitsByCourse = {
      'prep3-term1': summarizeForHome('prep3-term1'),
      'prep3-term2': summarizeForHome('prep3-term2'),
    };

    render(<HomeClient unitsByCourse={unitsByCourse} />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/1.1',
      );
    });
    expect(
      screen.getByRole('heading', { name: /التفكير الحاسوبي وحل المشكلات/ }),
    ).toBeInTheDocument();

    // Switch dynamically to Term 2 via catalog switcher when only unitsByCourse is provided
    fireEvent.click(screen.getByTestId('toggle-course-catalog-btn'));
    const term2Card = await screen.findByTestId('catalog-course-prep3-term2-ict');
    const switchBtn = term2Card.querySelector('button');
    expect(switchBtn).not.toBeNull();
    fireEvent.click(switchBtn!);

    await waitFor(() => {
      expect(screen.getByText(/القواميس \(Dictionaries\)/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/التفكير الحاسوبي وحل المشكلات/)).not.toBeInTheDocument();
  });

  it('T2.1.6: ExamClient auto-submits exam and renders score report when countdown timer expires', async () => {
    render(
      <ExamClient
        stations={[
          {
            id: 'station-1',
            number: 1,
            title: 'المحطة الأولى',
            termId: 'prep3-term1',
            packId: 'prep3-term1',
            lessons: [{ id: '1.1', title: 'درس 1' }],
          },
        ]}
        quizPool={[
          {
            id: 'timer-exp-q1',
            stationId: 'station-1',
            microLessonId: '1.1',
            kind: 'mcq',
            question: 'سؤال انتهاء المؤقت',
            options: [
              { id: 'a', text: 'إجابة صحيحة', isCorrect: true, feedback: 'إجابة صحيحة وممتازة' },
              { id: 'b', text: 'إجابة خاطئة', isCorrect: false, feedback: 'إجابة غير دقيقة حاول مجددا' },
            ],
            explanation: 'تفسير واضح لاختبار انتهاء مؤقت الامتحان.',
          },
        ]}
      />,
    );

    const startBtn = await screen.findByRole('button', { name: /ابدأ الامتحان/ });
    fireEvent.click(screen.getByRole('button', { name: '10 د' }));

    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    fireEvent.click(startBtn);
    expect(screen.getByText('10:00')).toBeInTheDocument();

    await vi.advanceTimersByTimeAsync(10 * 60 * 1000);
    vi.useRealTimers();

    await waitFor(() => {
      expect(screen.getByText(/تقرير نتيجة الامتحان/)).toBeInTheDocument();
    });
    const events = await db.learningEvents.where('type').equals('quiz_submitted').toArray();
    expect(events).toHaveLength(1);
    expect(events[0]?.lessonId).toBe('exam');
  });
});
