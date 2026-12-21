import { describe, expect, it } from 'vitest';
import type { LessonPack } from '@/types/curriculum';
import { getSpotBugCodeLines } from '@/content/validation';
import { isSafeBlockId } from '@/lib/storage/progress';
import { evaluateShortAnswerLocally } from '@/lib/grading/localFallback';
import {
  ICT_U1_L1_FLASHCARDS,
  ICT_U1_L2_FLASHCARDS,
  ICT_U1_L3_FLASHCARDS,
  ICT_U1_L4_FLASHCARDS,
  ICT_U1_L5_FLASHCARDS,
  ALL_ICT_U1_FLASHCARDS,
} from '../prep3-term1-ict/flashcards';
import { UNIT1_ICT_EXAM_BANK } from '../prep3-term1-ict/examBank';
import {
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_PREFIX,
  countIctTextbookItems,
  verifyIctLessonContract,
} from './ictContractHelpers';
import {
  ICT_L1_RUBRIC_ACTIVITY,
  ICT_LESSON_1,
} from '../prep3-term1-ict/lesson1';
import {
  ICT_L2_RUBRIC_ACTIVITY,
  ICT_LESSON_2,
} from '../prep3-term1-ict/lesson2';
import {
  ICT_L3_RUBRIC_ACTIVITY,
  ICT_LESSON_3,
} from '../prep3-term1-ict/lesson3';
import {
  ICT_L4_RUBRIC_ACTIVITY,
  ICT_LESSON_4,
} from '../prep3-term1-ict/lesson4';
import {
  ICT_L5_RUBRIC_ACTIVITY,
  ICT_LESSON_5,
} from '../prep3-term1-ict/lesson5';
import { ICT_PREP3_TERM1_PACK, UNIT1_ICT_PACK } from '../prep3-term1-ict/unit1';
import {
  ALL_ICT_U2_FLASHCARDS,
  ICT_U2_L1_FLASHCARDS,
  ICT_U2_L2_FLASHCARDS,
  ICT_U2_L3_FLASHCARDS,
  ICT_U2_L4_FLASHCARDS,
} from '../prep3-term1-ict/unit2/u2-flashcards';
import { UNIT2_ICT_EXAM_BANK } from '../prep3-term1-ict/unit2/u2-examBank';
import {
  ICT_U2_L1_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_1,
} from '../prep3-term1-ict/unit2/u2-lesson1';
import {
  ICT_U2_L2_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_2,
} from '../prep3-term1-ict/unit2/u2-lesson2';
import {
  ICT_U2_L3_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_3,
} from '../prep3-term1-ict/unit2/u2-lesson3';
import {
  ICT_U2_L4_RUBRIC_ACTIVITY,
  ICT_U2_L4_RUBRIC_TRAINING,
  ICT_U2_LESSON_4,
} from '../prep3-term1-ict/unit2/u2-lesson4';
import { UNIT2_ICT_PACK } from '../prep3-term1-ict/unit2/unit2';
import { getAllLessons, getCoursePackById, validateCoursePack } from '../index';
import { getCourseBundleById } from '../bundles';

const BANNED_TERM_RE = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;
const FAKE_TERM2_RE = /prep3-term2|الترم الثاني|الفصل الدراسي الثاني/;

const ICT_U1_LESSON_IDS = [
  'ict-p3t1-u1-l1',
  'ict-p3t1-u1-l2',
  'ict-p3t1-u1-l3',
  'ict-p3t1-u1-l4',
  'ict-p3t1-u1-l5',
] as const;

const ICT_U2_LESSON_IDS = [
  'ict-p3t1-u2-l1',
  'ict-p3t1-u2-l2',
  'ict-p3t1-u2-l3',
  'ict-p3t1-u2-l4',
] as const;

function makeSampleValidLesson(): LessonPack {
  return {
    id: 'ict-p3t1-u1-l1',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    order: 1,
    title: 'درس اختباري',
    durationMin: 15,
    contentVersion: 1,
    coverImage: '',
    summary: 'ملخص اختباري للتحقق من عقد التحقق.',
    objectives: ['اختبار التنفيذ الفعلي في Skulpt'],
    flashcards: ICT_U1_L1_FLASHCARDS,
    sections: [
      {
        id: 'ict-p3t1-u1-l1-s1',
        title: 'الشرح والتنفيذ',
        kind: 'concept',
        tiles: [
          {
            id: 'ict-t-u1-l1-s1-model',
            type: 'richText',
            data: {
              heading: 'النموذج الذهني',
              body: 'نجمع الأعداد من 1 إلى 5 باستخدام حلقة `for` ومتغير مجموع.',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-cv',
            type: 'codeView',
            data: {
              title: 'قراءة رقم وطباعته',
              code: 'x = int(input("Num: "))\nprint(x * 2)',
              runnable: true,
            },
          },
          {
            id: 'ict-t-u1-l1-s1-po',
            type: 'predictOutput',
            data: {
              prompt: 'توقع ناتج حلقة range',
              code: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
              runnable: true,
              expectedOutput: '6',
              options: [
                { id: 'a', text: '6', isCorrect: true, feedback: 'صحيح: 1 + 2 + 3 = 6.' },
                { id: 'b', text: '10', isCorrect: false, feedback: 'الحد الأعلى 4 مستبعد.' },
              ],
              explanation: 'range(1, 4) يولد 1 و 2 و 3 فقط.',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-sb',
            type: 'spotBug',
            data: {
              mode: 'code',
              prompt: 'اكتشف الخطأ',
              code: 'a = 5\nif a = 5:\n    print("ok")',
              bugLine: 2,
              fixedLine: 'if a == 5:',
              fixExplanation: 'نستخدم == للمقارنة وليس =.',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-cl-fill',
            type: 'codeLab',
            data: {
              mode: 'fillLine',
              prompt: 'أكمل الطباعة',
              starterCode: 'n = int(input())\nprint(___)',
              solutionCode: 'n = int(input())\nprint(n + 1)',
              checks: [{ id: 'c1', stdin: ['4'], expectedOutputRegex: '^5$' }],
              hint: 'استخدم n + 1',
              quickChips: ['n + 1', 'for i in range(1, 6):'],
            },
          },
          {
            id: 'ict-t-u1-l1-s1-cl-scaff',
            type: 'codeLab',
            data: {
              mode: 'scaffolded',
              prompt: 'أكمل شرط الزوجية',
              starterCode: 'x = 4\nif ___:\n    print("even")',
              solutionCode: 'x = 4\nif x % 2 == 0:\n    print("even")',
              checks: [{ id: 'c1', stdin: [], expectedOutputRegex: '^even$', fullStdout: true }],
              hint: 'استخدم باقي القسمة % 2',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-cl-free',
            type: 'codeLab',
            data: {
              mode: 'freeRun',
              prompt: 'اطبع المجموع من 1 إلى 5',
              starterCode: 'total = 0',
              solutionCode: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
              checks: [{ id: 'c1', stdin: [], expectedOutputRegex: '15' }],
              hint: 'استخدم حلقة for مع range(1, 6)',
              quickChips: ['total += i'],
            },
          },
          {
            id: 'ict-t-u1-l1-s1-sa',
            type: 'shortAnswer',
            data: {
              prompt: 'اشرح خطوات الحل.',
              questionId: 'ict-q-l1-s1-sample',
              modelAnswer: 'فهم المشكلة وتحديد المدخلات والمخرجات ثم كتابة الخوارزمية.',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-tf1',
            type: 'mcqQuestion',
            data: {
              sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص 13)`,
              question: 'التفكير الحاسوبي أسلوب منظم لحل المشكلات.',
              options: [
                { id: 't', text: 'صواب', isCorrect: true, feedback: 'أحسنت يا متعلم!' },
                { id: 'f', text: 'خطأ', isCorrect: false, feedback: 'راجع التعريف في بداية الدرس.' },
              ],
              explanation: 'التفكير الحاسوبي يساعدنا على حل المشكلات بطريقة منظمة.',
            },
          },
          {
            id: 'ict-t-u1-l1-s1-mcq1',
            type: 'mcqQuestion',
            data: {
              sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص 14)`,
              question: 'أي دالة تستقبل بيانات من المستخدم؟',
              options: [
                { id: 'a', text: 'print()', isCorrect: false, feedback: 'print للعرض فقط.' },
                { id: 'b', text: 'int()', isCorrect: false, feedback: 'int للتحويل إلى عدد صحيح.' },
                { id: 'c', text: 'range()', isCorrect: false, feedback: 'range لتوليد نطاق أعداد.' },
                { id: 'd', text: 'input()', isCorrect: true, feedback: 'صحيح يا متعلم! input تستقبل الإدخال.' },
              ],
              explanation: 'دالة input() تستقبل المدخلات من المستخدم.',
            },
          },
        ],
      },
    ],
  };
}

describe('ICT Prep 3 Term 1 Unit 1 — Flashcards, Exam Bank & Contract Harness', () => {
  it('validates ICT Unit 1 flashcards coverage, structure, ASCII IDs, and banned terms', () => {
    const perLessonArrays = [
      { lessonId: 'ict-p3t1-u1-l1', cards: ICT_U1_L1_FLASHCARDS },
      { lessonId: 'ict-p3t1-u1-l2', cards: ICT_U1_L2_FLASHCARDS },
      { lessonId: 'ict-p3t1-u1-l3', cards: ICT_U1_L3_FLASHCARDS },
      { lessonId: 'ict-p3t1-u1-l4', cards: ICT_U1_L4_FLASHCARDS },
      { lessonId: 'ict-p3t1-u1-l5', cards: ICT_U1_L5_FLASHCARDS },
    ];

    expect(ALL_ICT_U1_FLASHCARDS.length).toBeGreaterThanOrEqual(45);
    expect(ALL_ICT_U1_FLASHCARDS).toHaveLength(
      perLessonArrays.reduce((sum, entry) => sum + entry.cards.length, 0),
    );

    const seenIds = new Set<string>();

    for (const { lessonId, cards } of perLessonArrays) {
      expect(cards.length, `${lessonId} must have >= 8 flashcards`).toBeGreaterThanOrEqual(8);
      const lessonNumber = lessonId.slice(-1);
      const sectionRe = new RegExp(`^ict-p3t1-u1-l${lessonNumber}-s\\d+$`);

      for (const card of cards) {
        expect(isSafeBlockId(card.id), `Unsafe flashcard id ${card.id}`).toBe(true);
        expect(card.id.length).toBeLessThanOrEqual(64);
        expect(seenIds.has(card.id), `Duplicate flashcard id ${card.id}`).toBe(false);
        seenIds.add(card.id);

        expect(card.courseId).toBe('prep3-term1-ict');
        expect(card.unitId).toBe('ict-p3t1-u1');
        expect(card.lessonId).toBe(lessonId);
        expect(card.sectionId).toMatch(sectionRe);
        expect(card.termAr.trim().length).toBeGreaterThan(2);
        expect(card.termEn.trim().length).toBeGreaterThan(1);
        expect(card.definition.trim().length).toBeGreaterThan(15);
        expect(card.example?.trim().length ?? 0).toBeGreaterThan(5);

        const serialized = JSON.stringify(card);
        expect(serialized, `Banned term in flashcard ${card.id}`).not.toMatch(BANNED_TERM_RE);
        expect(serialized, `Fake Term 2 reference in flashcard ${card.id}`).not.toMatch(
          FAKE_TERM2_RE,
        );
      }
    }
  });

  it('validates UNIT1_ICT_EXAM_BANK has 40 balanced items across L1–L5 with valid schemas and zero banned terms', () => {
    expect(UNIT1_ICT_EXAM_BANK).toHaveLength(40);

    const seenIds = new Set<string>();
    const countsByLesson = new Map<string, number>(ICT_U1_LESSON_IDS.map((id) => [id, 0]));
    const countsByKind = new Map<string, number>();

    for (const q of UNIT1_ICT_EXAM_BANK) {
      expect(isSafeBlockId(q.id), `Unsafe exam question id ${q.id}`).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenIds.has(q.id), `Duplicate exam question id ${q.id}`).toBe(false);
      seenIds.add(q.id);

      expect(ICT_U1_LESSON_IDS).toContain(q.lessonId);
      countsByLesson.set(q.lessonId, (countsByLesson.get(q.lessonId) ?? 0) + 1);
      countsByKind.set(q.kind, (countsByKind.get(q.kind) ?? 0) + 1);

      const lessonNum = q.lessonId.slice(-1);
      expect(q.sectionId, `Invalid sectionId ${q.sectionId} on ${q.id}`).toMatch(
        new RegExp(`^ict-p3t1-u1-l${lessonNum}-s\\d+$`),
      );
      expect(q.sourceTag?.trim().length ?? 0).toBeGreaterThan(3);
      expect(
        q.explanation.trim().length,
        `Short explanation on exam question ${q.id}`,
      ).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const opt of q.options) {
          expect(
            opt.feedback.trim().length,
            `Short feedback on ${q.id}/${opt.id}`,
          ).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
        const pairIds = new Set<string>();
        for (const pair of q.pairs) {
          expect(pair.id.trim().length).toBeGreaterThan(0);
          expect(pairIds.has(pair.id)).toBe(false);
          pairIds.add(pair.id);
          expect(pair.left.trim().length).toBeGreaterThan(0);
          expect(pair.right.trim().length).toBeGreaterThan(0);
        }
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        const itemIds = new Set<string>();
        for (const item of q.items) {
          expect(itemIds.has(item.id)).toBe(false);
          itemIds.add(item.id);
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }

      const serialized = JSON.stringify(q);
      expect(serialized, `Banned term in exam question ${q.id}`).not.toMatch(BANNED_TERM_RE);
      expect(serialized, `Fake Term 2 reference in exam question ${q.id}`).not.toMatch(
        FAKE_TERM2_RE,
      );
    }

    for (const lessonId of ICT_U1_LESSON_IDS) {
      expect(countsByLesson.get(lessonId), `${lessonId} exam count`).toBeGreaterThanOrEqual(6);
    }

    expect(countsByKind.get('mcq')).toBe(30);
    expect(countsByKind.get('matching')).toBe(5);
    expect(countsByKind.get('sorting')).toBe(5);
  });

  it('verifyIctLessonContract executes runnable Python tiles via real Skulpt worker and enforces Known-to-Unknown + fading rules', async () => {
    const validLesson = makeSampleValidLesson();
    await expect(
      verifyIctLessonContract(validLesson, {
        order: 1,
        forbiddenRegexes: [/\belif\b/, /\bwhile\b/, /\bdef\b/, /\btry\s*:/, /\bexcept\b/],
        forbidMembershipIn: true,
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).resolves.toBeUndefined();

    // Rejects membership `in` outside `for <var> in range(...)` when forbidMembershipIn is enabled
    const badMembership = makeSampleValidLesson();
    badMembership.sections[0]!.tiles[1] = {
      id: 'ict-t-u1-l1-s1-cv',
      type: 'codeView',
      data: {
        code: 'print("h" in "hello")',
        runnable: true,
      },
    };
    await expect(
      verifyIctLessonContract(badMembership, {
        order: 1,
        forbiddenRegexes: [],
        forbidMembershipIn: true,
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/membership/i);

    // Rejects non-textbook methods in core codeLab solutionCode / checks
    const badMethod = makeSampleValidLesson();
    const clTile = badMethod.sections[0]!.tiles.find((t) => t.id === 'ict-t-u1-l1-s1-cl-free')!;
    if (clTile.type === 'codeLab') {
      clTile.data.solutionCode = 's = "123"\nprint(s.isdigit())';
      clTile.data.checks = [{ id: 'c1', stdin: [], expectedOutputRegex: 'True' }];
    }
    await expect(
      verifyIctLessonContract(badMethod, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/isdigit/);

    // Rejects Worked-Example Fading violation (codeLab before codeView)
    const badFading = makeSampleValidLesson();
    const tiles = badFading.sections[0]!.tiles;
    const cvTile = tiles[1]!;
    tiles[1] = tiles[4]!;
    tiles[4] = cvTile;
    await expect(
      verifyIctLessonContract(badFading, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/codeView.*codeLab/i);

    // Rejects Worked-Example Fading violation when a required lab stage (scaffolded) is missing
    const missingScaffold = makeSampleValidLesson();
    missingScaffold.sections[0]!.tiles = missingScaffold.sections[0]!.tiles.filter(
      (t) => t.id !== 'ict-t-u1-l1-s1-cl-scaff',
    );
    await expect(
      verifyIctLessonContract(missingScaffold, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/missing required scaffolded codeLab stage/i);

    // Rejects out-of-order fillLine -> scaffolded -> fillLine fading
    const badFillOrder = makeSampleValidLesson();
    const scaffIdx = badFillOrder.sections[0]!.tiles.findIndex(
      (t) => t.id === 'ict-t-u1-l1-s1-cl-scaff',
    );
    badFillOrder.sections[0]!.tiles.splice(
      scaffIdx + 1,
      0,
      {
        id: 'ict-t-u1-l1-s1-cl-fill-late',
        type: 'codeLab',
        data: {
          mode: 'fillLine',
          prompt: 'إكمال متأخر بعد scaffolded',
          starterCode: 'print(___)',
          solutionCode: 'print(10)',
          checks: [{ id: 'c1', stdin: [], expectedOutputRegex: '10' }],
          hint: 'اطبع 10',
        },
      },
    );
    await expect(
      verifyIctLessonContract(badFillOrder, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/fillLine codeLab must precede scaffolded codeLab/i);

    // Rejects predictOutput when isCorrect flags are swapped between 6 and 10
    const swappedPredict = makeSampleValidLesson();
    const poTile = swappedPredict.sections[0]!.tiles.find((t) => t.id === 'ict-t-u1-l1-s1-po');
    if (poTile?.type === 'predictOutput') {
      poTile.data.options[0]!.isCorrect = false;
      poTile.data.options[1]!.isCorrect = true;
    }
    await expect(
      verifyIctLessonContract(swappedPredict, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/does not match observed stdout/i);

    // Rejects forbidden keyword (e.g. elif) in quickChips or code
    const badKeyword = makeSampleValidLesson();
    const clFill = badKeyword.sections[0]!.tiles[4]!;
    if (clFill.type === 'codeLab') {
      clFill.data.quickChips = ['elif x > 0:'];
    }
    await expect(
      verifyIctLessonContract(badKeyword, {
        order: 1,
        forbiddenRegexes: [/\belif\b/],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/Known-to-Unknown/i);

    // Rejects predictOutput without a preceding mental-model tile
    const noMentalModel = makeSampleValidLesson();
    noMentalModel.sections[0]!.tiles = noMentalModel.sections[0]!.tiles.filter(
      (t) => t.type !== 'richText',
    );
    await expect(
      verifyIctLessonContract(noMentalModel, {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 1,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/PRIMM/i);

    // Rejects mismatched textbook T/F count
    await expect(
      verifyIctLessonContract(makeSampleValidLesson(), {
        order: 1,
        forbiddenRegexes: [],
        expectedTfCount: 2,
        expectedMcqCount: 1,
      }),
    ).rejects.toThrow(/expected 2 textbook T\/F/i);
  });

  it('Lesson 1.1 satisfies full Skulpt execution, Known-to-Unknown, Worked-Example Fading, 20 T/F + 20 MCQ + Rubric contract', async () => {
    await verifyIctLessonContract(ICT_LESSON_1, {
      order: 1,
      expectedTfCount: 20,
      expectedMcqCount: 20,
      forbidMembershipIn: true,
      forbiddenRegexes: [
        /\belif\b/,
        /\bwhile\b/,
        /\bdef\b/,
        /\breturn\b/,
        /\btry\b/,
        /\bexcept\b/,
        /\bbreak\b/,
        /\bValueError\b/,
        /\bZeroDivisionError\b/,
        /\.append\(/,
        /\.remove\(/,
        /\.upper\(/,
        /\.lower\(/,
        /\blen\(/,
        /\blist\(/,
        /\[|\]/,
      ],
    });

    expect(ICT_LESSON_1.nextLessonId).toBe('ict-p3t1-u1-l2');
    expect(ICT_LESSON_1.coverImage).toBe('ict/u1/cover-l1.png');
    expect(ICT_LESSON_1.mediaAssets ?? []).toHaveLength(9);
    expect(ICT_LESSON_1.flashcards).toBe(ICT_U1_L1_FLASHCARDS);

    expect(ICT_LESSON_1.sections.map((s) => s.id)).toEqual([
      'ict-p3t1-u1-l1-s1',
      'ict-p3t1-u1-l1-s2',
      'ict-p3t1-u1-l1-s3',
      'ict-p3t1-u1-l1-s4',
      'ict-p3t1-u1-l1-s5',
      'ict-p3t1-u1-l1-s6',
      'ict-p3t1-u1-l1-s7',
      'ict-p3t1-u1-l1-s8',
    ]);

    const sectionIds = new Set(ICT_LESSON_1.sections.map((s) => s.id));
    for (const card of ICT_U1_L1_FLASHCARDS) {
      if (card.sectionId) {
        expect(sectionIds.has(card.sectionId)).toBe(true);
      }
    }
    for (const q of UNIT1_ICT_EXAM_BANK.filter((item) => item.lessonId === 'ict-p3t1-u1-l1')) {
      expect(sectionIds.has(q.sectionId)).toBe(true);
    }

    for (const section of ICT_LESSON_1.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeLab') {
          expect(tile.data.hints?.length ?? 0, `3 hints required on ${tile.id}`).toBeGreaterThanOrEqual(3);
        }
      }
    }

    expect(ICT_L1_RUBRIC_ACTIVITY).toMatchObject({
      questionId: 'ict-q-l1-s5-ct-activity',
      courseId: 'prep3-term1-ict',
      lessonId: 'ict-p3t1-u1-l1',
      sectionId: 'ict-p3t1-u1-l1-s5',
      gradeLevel: 'prep3',
    });
    expect(ICT_L1_RUBRIC_ACTIVITY.requiredConcepts.length).toBeGreaterThanOrEqual(3);
    const rubricSerialized = JSON.stringify(ICT_L1_RUBRIC_ACTIVITY);
    expect(rubricSerialized).not.toMatch(BANNED_TERM_RE);
    expect(rubricSerialized).not.toMatch(FAKE_TERM2_RE);

    const s5 = ICT_LESSON_1.sections.find((s) => s.id === 'ict-p3t1-u1-l1-s5');
    expect(
      s5?.tiles.some(
        (t) =>
          t.type === 'shortAnswer' &&
          !t.data.ungraded &&
          t.data.questionId === ICT_L1_RUBRIC_ACTIVITY.questionId,
      ),
    ).toBe(true);
  });

  it('Lesson 1.2 satisfies full Skulpt execution, Known-to-Unknown, Worked-Example Fading, 19 T/F + 20 MCQ + Rubric contract', async () => {
    const l2ForbiddenRegexes = [
      /\belif\b/,
      /\bwhile\b/,
      /\bdef\b/,
      /\breturn\b/,
      /\btry\b/,
      /\bexcept\b/,
      /\bbreak\b/,
      /\bValueError\b/,
      /\bZeroDivisionError\b/,
      /\.sort\(/,
      /\.append\(/,
      /\.remove\(/,
      /\.upper\(/,
      /\.lower\(/,
      /\blen\(/,
      /\blist\(/,
      /\[|\]/,
    ];

    await verifyIctLessonContract(ICT_LESSON_2, {
      order: 2,
      expectedTfCount: 19,
      expectedMcqCount: 20,
      forbidMembershipIn: true,
      forbiddenRegexes: l2ForbiddenRegexes,
    });

    expect(ICT_LESSON_2.prevLessonId).toBe('ict-p3t1-u1-l1');
    expect(ICT_LESSON_2.nextLessonId).toBe('ict-p3t1-u1-l3');
    expect(ICT_LESSON_2.coverImage).toBe('ict/u1/cover-l2.png');
    expect(ICT_LESSON_2.mediaAssets ?? []).toHaveLength(9);
    expect(ICT_LESSON_2.flashcards).toBe(ICT_U1_L2_FLASHCARDS);

    expect(ICT_LESSON_2.sections.map((s) => s.id)).toEqual([
      'ict-p3t1-u1-l2-s1',
      'ict-p3t1-u1-l2-s2',
      'ict-p3t1-u1-l2-s3',
      'ict-p3t1-u1-l2-s4',
      'ict-p3t1-u1-l2-s5',
      'ict-p3t1-u1-l2-s6',
      'ict-p3t1-u1-l2-s7',
    ]);

    const sectionIds = new Set(ICT_LESSON_2.sections.map((s) => s.id));
    for (const card of ICT_U1_L2_FLASHCARDS) {
      if (card.sectionId) {
        expect(sectionIds.has(card.sectionId)).toBe(true);
      }
    }
    for (const q of UNIT1_ICT_EXAM_BANK.filter((item) => item.lessonId === 'ict-p3t1-u1-l2')) {
      expect(sectionIds.has(q.sectionId)).toBe(true);
    }

    for (const section of ICT_LESSON_2.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeLab') {
          expect(tile.data.hints?.length ?? 0, `3 hints required on ${tile.id}`).toBeGreaterThanOrEqual(3);
        }
        if (
          tile.type === 'codeLab' ||
          tile.type === 'shortAnswer' ||
          tile.type === 'orderFlowBuilder' ||
          tile.type === 'spotBug' ||
          tile.type === 'interactiveSim'
        ) {
          for (const re of l2ForbiddenRegexes) {
            expect(tile.data.prompt, `Forbidden pattern ${re} in ${tile.id}.prompt`).not.toMatch(re);
          }
          if (tile.type === 'shortAnswer') {
            for (const chip of tile.data.quickChips ?? []) {
              for (const re of l2ForbiddenRegexes) {
                expect(chip, `Forbidden pattern ${re} in ${tile.id}.quickChips`).not.toMatch(re);
              }
            }
          }
        }
      }
    }

    expect(ICT_L2_RUBRIC_ACTIVITY).toMatchObject({
      questionId: 'ict-q-l2-s4-ai-vs-trad',
      courseId: 'prep3-term1-ict',
      lessonId: 'ict-p3t1-u1-l2',
      sectionId: 'ict-p3t1-u1-l2-s4',
      gradeLevel: 'prep3',
    });
    expect(ICT_L2_RUBRIC_ACTIVITY.requiredConcepts.length).toBeGreaterThanOrEqual(3);
    const rubricSerialized = JSON.stringify(ICT_L2_RUBRIC_ACTIVITY);
    expect(rubricSerialized).not.toMatch(BANNED_TERM_RE);
    expect(rubricSerialized).not.toMatch(FAKE_TERM2_RE);

    const s4 = ICT_LESSON_2.sections.find((s) => s.id === 'ict-p3t1-u1-l2-s4');
    expect(
      s4?.tiles.some(
        (t) =>
          t.type === 'shortAnswer' &&
          !t.data.ungraded &&
          t.data.questionId === ICT_L2_RUBRIC_ACTIVITY.questionId,
      ),
    ).toBe(true);
  });

  it('Lesson 1.3 satisfies full Skulpt execution, Known-to-Unknown, Worked-Example Fading, 20 T/F + 19 MCQ + Textbook-only Core Checks + Rubric contract', async () => {
    const l3ForbiddenRegexes = [
      /\belif\b/,
      /\bwhile\b/,
      /\bdef\b/,
      /\breturn\b/,
      /\btry\s*:/,
      /\bexcept\b/,
      /\bValueError\b/,
      /\bZeroDivisionError\b/,
    ];
    const nonTextbookMethodRe = /\b(isdigit|isupper|islower|isalpha|isalnum|isnumeric)\b/;

    await verifyIctLessonContract(ICT_LESSON_3, {
      order: 3,
      expectedTfCount: 20,
      expectedMcqCount: 19,
      forbidMembershipIn: false,
      forbidNonTextbookMethodsInCoreChecks: true,
      forbiddenRegexes: l3ForbiddenRegexes,
    });

    expect(ICT_LESSON_3.prevLessonId).toBe('ict-p3t1-u1-l2');
    expect(ICT_LESSON_3.nextLessonId).toBe('ict-p3t1-u1-l4');
    expect(ICT_LESSON_3.coverImage).toBe('ict/u1/cover-l3.png');
    expect(ICT_LESSON_3.mediaAssets ?? []).toHaveLength(9);
    expect(ICT_LESSON_3.flashcards).toBe(ICT_U1_L3_FLASHCARDS);

    expect(ICT_LESSON_3.sections.map((s) => s.id)).toEqual([
      'ict-p3t1-u1-l3-s1',
      'ict-p3t1-u1-l3-s2',
      'ict-p3t1-u1-l3-s3',
      'ict-p3t1-u1-l3-s4',
      'ict-p3t1-u1-l3-s5',
      'ict-p3t1-u1-l3-s6',
      'ict-p3t1-u1-l3-s7',
    ]);

    const sectionIds = new Set(ICT_LESSON_3.sections.map((s) => s.id));
    for (const card of ICT_U1_L3_FLASHCARDS) {
      if (card.sectionId) {
        expect(sectionIds.has(card.sectionId)).toBe(true);
      }
    }
    for (const q of UNIT1_ICT_EXAM_BANK.filter((item) => item.lessonId === 'ict-p3t1-u1-l3')) {
      expect(sectionIds.has(q.sectionId)).toBe(true);
    }

    for (const section of ICT_LESSON_3.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeLab') {
          expect(tile.data.hints?.length ?? 0, `3 hints required on ${tile.id}`).toBeGreaterThanOrEqual(3);
          expect(tile.data.prompt).not.toMatch(nonTextbookMethodRe);
        }
        if (
          tile.type === 'codeLab' ||
          tile.type === 'shortAnswer' ||
          tile.type === 'orderFlowBuilder' ||
          tile.type === 'spotBug' ||
          tile.type === 'interactiveSim' ||
          tile.type === 'predictOutput'
        ) {
          for (const re of l3ForbiddenRegexes) {
            expect(tile.data.prompt, `Forbidden pattern ${re} in ${tile.id}.prompt`).not.toMatch(re);
          }
          if (tile.type === 'shortAnswer') {
            for (const chip of tile.data.quickChips ?? []) {
              for (const re of l3ForbiddenRegexes) {
                expect(chip, `Forbidden pattern ${re} in ${tile.id}.quickChips`).not.toMatch(re);
              }
            }
          }
        }
        if (tile.type === 'codeView') {
          expect(tile.data.code).not.toMatch(nonTextbookMethodRe);
        }
      }
    }

    const s3 = ICT_LESSON_3.sections.find((s) => s.id === 'ict-p3t1-u1-l3-s3');
    expect(
      s3?.tiles.some(
        (t) =>
          (t.type === 'accordion' &&
            (t.data.heading?.includes('تحدٍ إضافي للمتميزين') ||
              t.data.items.some((i) => i.title.includes('تحدٍ إضافي')))) ||
          (t.type === 'richText' && Boolean(t.data.heading?.includes('تحدٍ إضافي للمتميزين'))),
      ),
    ).toBe(true);

    expect(ICT_L3_RUBRIC_ACTIVITY).toMatchObject({
      questionId: 'ict-q-l3-s4-lists-strings',
      courseId: 'prep3-term1-ict',
      lessonId: 'ict-p3t1-u1-l3',
      sectionId: 'ict-p3t1-u1-l3-s4',
      gradeLevel: 'prep3',
    });
    expect(ICT_L3_RUBRIC_ACTIVITY.requiredConcepts.length).toBeGreaterThanOrEqual(3);
    const rubricSerialized = JSON.stringify(ICT_L3_RUBRIC_ACTIVITY);
    expect(rubricSerialized).not.toMatch(BANNED_TERM_RE);
    expect(rubricSerialized).not.toMatch(FAKE_TERM2_RE);

    const s4 = ICT_LESSON_3.sections.find((s) => s.id === 'ict-p3t1-u1-l3-s4');
    expect(
      s4?.tiles.some(
        (t) =>
          t.type === 'shortAnswer' &&
          !t.data.ungraded &&
          t.data.questionId === ICT_L3_RUBRIC_ACTIVITY.questionId,
      ),
    ).toBe(true);
  });

  it('Lesson 1.4 satisfies full Skulpt execution, Known-to-Unknown, Worked-Example Fading, 20 T/F + 20 MCQ + Textbook-only Core Checks + Rubric contract', async () => {
    const l4ForbiddenRegexes = [
      /\belif\b/,
      /\bwhile\b/,
      /\btry\s*:/,
      /\bexcept\b/,
      /\bValueError\b/,
      /\bZeroDivisionError\b/,
    ];
    const nonTextbookMethodRe = /\b(isdigit|isupper|islower|isalpha|isalnum|isnumeric)\b/;

    await verifyIctLessonContract(ICT_LESSON_4, {
      order: 4,
      expectedTfCount: 20,
      expectedMcqCount: 20,
      forbidMembershipIn: false,
      forbidNonTextbookMethodsInCoreChecks: true,
      forbiddenRegexes: l4ForbiddenRegexes,
    });

    expect(ICT_LESSON_4.prevLessonId).toBe('ict-p3t1-u1-l3');
    expect(ICT_LESSON_4.nextLessonId).toBe('ict-p3t1-u1-l5');
    expect(ICT_LESSON_4.coverImage).toBe('ict/u1/cover-l4.png');
    expect(ICT_LESSON_4.mediaAssets ?? []).toHaveLength(9);
    expect(ICT_LESSON_4.flashcards).toBe(ICT_U1_L4_FLASHCARDS);

    expect(ICT_LESSON_4.sections.map((s) => s.id)).toEqual([
      'ict-p3t1-u1-l4-s1',
      'ict-p3t1-u1-l4-s2',
      'ict-p3t1-u1-l4-s3',
      'ict-p3t1-u1-l4-s4',
      'ict-p3t1-u1-l4-s5',
      'ict-p3t1-u1-l4-s6',
      'ict-p3t1-u1-l4-s7',
    ]);

    const sectionIds = new Set(ICT_LESSON_4.sections.map((s) => s.id));
    for (const card of ICT_U1_L4_FLASHCARDS) {
      if (card.sectionId) {
        expect(sectionIds.has(card.sectionId)).toBe(true);
      }
    }
    for (const q of UNIT1_ICT_EXAM_BANK.filter((item) => item.lessonId === 'ict-p3t1-u1-l4')) {
      expect(sectionIds.has(q.sectionId)).toBe(true);
    }

    for (const section of ICT_LESSON_4.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeLab') {
          expect(tile.data.hints?.length ?? 0, `3 hints required on ${tile.id}`).toBeGreaterThanOrEqual(3);
        }
        if (
          tile.type === 'codeLab' ||
          tile.type === 'shortAnswer' ||
          tile.type === 'orderFlowBuilder' ||
          tile.type === 'spotBug' ||
          tile.type === 'interactiveSim' ||
          tile.type === 'predictOutput'
        ) {
          for (const re of l4ForbiddenRegexes) {
            expect(tile.data.prompt, `Forbidden pattern ${re} in ${tile.id}.prompt`).not.toMatch(re);
          }
          expect(tile.data.prompt, `Non-textbook method in ${tile.id}.prompt`).not.toMatch(
            nonTextbookMethodRe,
          );
          if (tile.type === 'shortAnswer') {
            for (const chip of tile.data.quickChips ?? []) {
              for (const re of l4ForbiddenRegexes) {
                expect(chip, `Forbidden pattern ${re} in ${tile.id}.quickChips`).not.toMatch(re);
              }
              expect(chip, `Non-textbook method in ${tile.id}.quickChips`).not.toMatch(
                nonTextbookMethodRe,
              );
            }
            for (const text of [
              tile.data.modelAnswer ?? '',
              ...(tile.data.localKeywords ?? []),
              ...(tile.data.localFormulaTokens ?? []),
            ]) {
              expect(text, `Non-textbook method in ${tile.id} shortAnswer`).not.toMatch(
                nonTextbookMethodRe,
              );
            }
          }
        }
        if (tile.type === 'codeView') {
          expect(tile.data.code, `Non-textbook method in ${tile.id}.code`).not.toMatch(
            nonTextbookMethodRe,
          );
        } else if (tile.type === 'predictOutput') {
          expect(tile.data.code ?? '', `Non-textbook method in ${tile.id}.code`).not.toMatch(
            nonTextbookMethodRe,
          );
          expect(
            tile.data.explanation,
            `Non-textbook method in ${tile.id}.explanation`,
          ).not.toMatch(nonTextbookMethodRe);
        } else if (tile.type === 'spotBug') {
          if (tile.data.mode === 'code') {
            expect(
              getSpotBugCodeLines(tile.data).join('\n'),
              `Non-textbook method in ${tile.id}.code`,
            ).not.toMatch(nonTextbookMethodRe);
          }
          expect(tile.data.fixedLine, `Non-textbook method in ${tile.id}.fixedLine`).not.toMatch(
            nonTextbookMethodRe,
          );
          expect(
            tile.data.fixExplanation,
            `Non-textbook method in ${tile.id}.fixExplanation`,
          ).not.toMatch(nonTextbookMethodRe);
        } else if (tile.type === 'codeLab') {
          for (const text of [
            tile.data.starterCode,
            tile.data.solutionCode,
            tile.data.hint,
            ...(tile.data.hints ?? []),
            ...(tile.data.quickChips ?? []),
          ]) {
            expect(text, `Non-textbook method in ${tile.id}`).not.toMatch(nonTextbookMethodRe);
          }
        }
      }
    }

    expect(ICT_L4_RUBRIC_ACTIVITY).toMatchObject({
      questionId: 'ict-q-l4-s4-return-scope',
      courseId: 'prep3-term1-ict',
      lessonId: 'ict-p3t1-u1-l4',
      sectionId: 'ict-p3t1-u1-l4-s4',
      gradeLevel: 'prep3',
    });
    expect(ICT_L4_RUBRIC_ACTIVITY.requiredConcepts.length).toBeGreaterThanOrEqual(3);
    const rubricSerialized = JSON.stringify(ICT_L4_RUBRIC_ACTIVITY);
    expect(rubricSerialized).not.toMatch(BANNED_TERM_RE);
    expect(rubricSerialized).not.toMatch(FAKE_TERM2_RE);

    const s4 = ICT_LESSON_4.sections.find((s) => s.id === 'ict-p3t1-u1-l4-s4');
    expect(
      s4?.tiles.some(
        (t) =>
          t.type === 'shortAnswer' &&
          !t.data.ungraded &&
          t.data.questionId === ICT_L4_RUBRIC_ACTIVITY.questionId,
      ),
    ).toBe(true);
  });

  it('Lesson 1.5 satisfies full Skulpt execution, Known-to-Unknown, Worked-Example Fading, 20 T/F + 20 MCQ + Textbook-only Core Checks + Rubric contract', async () => {
    const l5ForbiddenRegexes = [/\belif\b/, /\bcontinue\b/];
    const nonTextbookMethodRe = /\b(isdigit|isupper|islower|isalpha|isalnum|isnumeric)\b/;

    await verifyIctLessonContract(ICT_LESSON_5, {
      order: 5,
      expectedTfCount: 20,
      expectedMcqCount: 20,
      forbidMembershipIn: false,
      forbidNonTextbookMethodsInCoreChecks: true,
      forbiddenRegexes: l5ForbiddenRegexes,
    });

    expect(ICT_LESSON_5.prevLessonId).toBe('ict-p3t1-u1-l4');
    expect(ICT_LESSON_5.nextLessonId).toBe('ict-p3t1-u2-l1');
    expect(ICT_LESSON_5.coverImage).toBe('ict/u1/cover-l5.png');
    expect(ICT_LESSON_5.mediaAssets ?? []).toHaveLength(9);
    expect(ICT_LESSON_5.flashcards).toBe(ICT_U1_L5_FLASHCARDS);

    expect(ICT_LESSON_5.sections.map((s) => s.id)).toEqual([
      'ict-p3t1-u1-l5-s1',
      'ict-p3t1-u1-l5-s2',
      'ict-p3t1-u1-l5-s3',
      'ict-p3t1-u1-l5-s4',
      'ict-p3t1-u1-l5-s5',
      'ict-p3t1-u1-l5-s6',
      'ict-p3t1-u1-l5-s7',
    ]);

    const sectionIds = new Set(ICT_LESSON_5.sections.map((s) => s.id));
    for (const card of ICT_U1_L5_FLASHCARDS) {
      if (card.sectionId) {
        expect(sectionIds.has(card.sectionId)).toBe(true);
      }
    }
    for (const q of UNIT1_ICT_EXAM_BANK.filter((item) => item.lessonId === 'ict-p3t1-u1-l5')) {
      expect(sectionIds.has(q.sectionId)).toBe(true);
    }

    for (const section of ICT_LESSON_5.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeLab') {
          expect(tile.data.hint.trim().length, `hint required on ${tile.id}`).toBeGreaterThan(0);
          expect(tile.data.hints?.length ?? 0, `3 hints required on ${tile.id}`).toBeGreaterThanOrEqual(3);
        }
        if (
          tile.type === 'codeLab' ||
          tile.type === 'shortAnswer' ||
          tile.type === 'orderFlowBuilder' ||
          tile.type === 'spotBug' ||
          tile.type === 'interactiveSim' ||
          tile.type === 'predictOutput'
        ) {
          for (const re of l5ForbiddenRegexes) {
            expect(tile.data.prompt, `Forbidden pattern ${re} in ${tile.id}.prompt`).not.toMatch(re);
          }
          expect(tile.data.prompt, `Non-textbook method in ${tile.id}.prompt`).not.toMatch(
            nonTextbookMethodRe,
          );
          if (tile.type === 'shortAnswer') {
            for (const chip of tile.data.quickChips ?? []) {
              for (const re of l5ForbiddenRegexes) {
                expect(chip, `Forbidden pattern ${re} in ${tile.id}.quickChips`).not.toMatch(re);
              }
              expect(chip, `Non-textbook method in ${tile.id}.quickChips`).not.toMatch(
                nonTextbookMethodRe,
              );
            }
            for (const text of [
              tile.data.hint ?? '',
              tile.data.modelAnswer ?? '',
              ...(tile.data.localKeywords ?? []),
              ...(tile.data.localFormulaTokens ?? []),
            ]) {
              expect(text, `Non-textbook method in ${tile.id} shortAnswer`).not.toMatch(
                nonTextbookMethodRe,
              );
              for (const re of l5ForbiddenRegexes) {
                expect(text, `Forbidden pattern ${re} in ${tile.id} shortAnswer`).not.toMatch(re);
              }
            }
          }
        }
        if (tile.type === 'codeView') {
          expect(tile.data.code, `Non-textbook method in ${tile.id}.code`).not.toMatch(
            nonTextbookMethodRe,
          );
        } else if (tile.type === 'predictOutput') {
          expect(tile.data.code ?? '', `Non-textbook method in ${tile.id}.code`).not.toMatch(
            nonTextbookMethodRe,
          );
          expect(
            tile.data.explanation,
            `Non-textbook method in ${tile.id}.explanation`,
          ).not.toMatch(nonTextbookMethodRe);
          for (const re of l5ForbiddenRegexes) {
            expect(tile.data.explanation, `Forbidden pattern ${re} in ${tile.id}.explanation`).not.toMatch(re);
          }
        } else if (tile.type === 'spotBug') {
          if (tile.data.mode === 'code') {
            const spotLines = getSpotBugCodeLines(tile.data);
            expect(spotLines.join('\n'), `Non-textbook method in ${tile.id}.code`).not.toMatch(
              nonTextbookMethodRe,
            );
            const bugRawLine = spotLines[tile.data.bugLine - 1] ?? '';
            const expectedIndent = /^(\s*)/.exec(bugRawLine)?.[1] ?? '';
            const fixedIndent = /^(\s*)/.exec(tile.data.fixedLine)?.[1] ?? '';
            expect(fixedIndent, `Indentation mismatch in ${tile.id}.fixedLine`).toBe(expectedIndent);
          }
          expect(tile.data.fixedLine, `Non-textbook method in ${tile.id}.fixedLine`).not.toMatch(
            nonTextbookMethodRe,
          );
          expect(
            tile.data.fixExplanation,
            `Non-textbook method in ${tile.id}.fixExplanation`,
          ).not.toMatch(nonTextbookMethodRe);
          for (const re of l5ForbiddenRegexes) {
            expect(tile.data.fixExplanation, `Forbidden pattern ${re} in ${tile.id}.fixExplanation`).not.toMatch(re);
          }
        } else if (tile.type === 'codeLab') {
          for (const text of [
            tile.data.starterCode,
            tile.data.solutionCode,
            tile.data.hint,
            ...(tile.data.hints ?? []),
            ...(tile.data.quickChips ?? []),
          ]) {
            expect(text, `Non-textbook method in ${tile.id}`).not.toMatch(nonTextbookMethodRe);
            for (const re of l5ForbiddenRegexes) {
              expect(text, `Forbidden pattern ${re} in ${tile.id}`).not.toMatch(re);
            }
          }
        } else if (tile.type === 'interactiveSim' && tile.data.mode === 'trapDetector') {
          for (const item of tile.data.items) {
            for (const text of [item.label, item.detail ?? '', item.clueAr]) {
              expect(text, `Non-textbook method in ${tile.id}`).not.toMatch(nonTextbookMethodRe);
              for (const re of l5ForbiddenRegexes) {
                expect(text, `Forbidden pattern ${re} in ${tile.id}`).not.toMatch(re);
              }
            }
          }
        } else if (tile.type === 'richText') {
          for (const re of l5ForbiddenRegexes) {
            expect(tile.data.body, `Forbidden pattern ${re} in ${tile.id}.body`).not.toMatch(re);
          }
        } else if (tile.type === 'mcqQuestion') {
          for (const re of l5ForbiddenRegexes) {
            expect(tile.data.question, `Forbidden pattern ${re} in ${tile.id}.question`).not.toMatch(re);
            expect(tile.data.explanation, `Forbidden pattern ${re} in ${tile.id}.explanation`).not.toMatch(re);
            for (const opt of tile.data.options) {
              expect(opt.feedback, `Forbidden pattern ${re} in ${tile.id}/${opt.id}.feedback`).not.toMatch(re);
            }
          }
        }
      }
    }

    const s2 = ICT_LESSON_5.sections.find((s) => s.id === 'ict-p3t1-u1-l5-s2');
    expect(
      s2?.tiles.some(
        (t) =>
          t.type === 'interactiveSim' &&
          t.data.mode === 'trapDetector' &&
          t.data.items.some((item) => item.isTrap),
      ),
    ).toBe(true);

    expect(ICT_L5_RUBRIC_ACTIVITY).toMatchObject({
      questionId: 'ict-q-l5-s4-try-except',
      courseId: 'prep3-term1-ict',
      lessonId: 'ict-p3t1-u1-l5',
      sectionId: 'ict-p3t1-u1-l5-s4',
      gradeLevel: 'prep3',
    });
    expect(ICT_L5_RUBRIC_ACTIVITY.requiredConcepts.length).toBeGreaterThanOrEqual(3);
    const rubricSerialized = JSON.stringify(ICT_L5_RUBRIC_ACTIVITY);
    expect(rubricSerialized).not.toMatch(BANNED_TERM_RE);
    expect(rubricSerialized).not.toMatch(FAKE_TERM2_RE);

    const s4 = ICT_LESSON_5.sections.find((s) => s.id === 'ict-p3t1-u1-l5-s4');
    const saTile = s4?.tiles.find(
      (t) =>
        t.type === 'shortAnswer' &&
        !t.data.ungraded &&
        t.data.questionId === ICT_L5_RUBRIC_ACTIVITY.questionId,
    );
    expect(saTile).toBeDefined();
    if (saTile?.type === 'shortAnswer') {
      const correctEval = evaluateShortAnswerLocally({
        answer: ICT_L5_RUBRIC_ACTIVITY.modelAnswer,
        localKeywords: saTile.data.localKeywords,
        localFormulaTokens: saTile.data.localFormulaTokens,
        modelAnswer: saTile.data.modelAnswer,
      });
      expect(correctEval.status).toBe('correct');
      expect(correctEval.score).toBe(1);

      const partialEval = evaluateShortAnswerLocally({
        answer: 'ValueError يحدث عند إدخال نص و ZeroDivisionError يحدث عند القسمة على صفر و try:',
        localKeywords: saTile.data.localKeywords,
        localFormulaTokens: saTile.data.localFormulaTokens,
        modelAnswer: saTile.data.modelAnswer,
      });
      expect(partialEval.status).toBe('partial');
      expect(partialEval.score).toBe(0.5);

      const incorrectEval = evaluateShortAnswerLocally({
        answer: 'إجابة غير مرتبطة بالسؤال',
        localKeywords: saTile.data.localKeywords,
        localFormulaTokens: saTile.data.localFormulaTokens,
        modelAnswer: saTile.data.modelAnswer,
      });
      expect(incorrectEval.status).toBe('incorrect');
      expect(incorrectEval.modelAnswer).toBe(ICT_L5_RUBRIC_ACTIVITY.modelAnswer);
    }

    const unit1Lessons = [
      ICT_LESSON_1,
      ICT_LESSON_2,
      ICT_LESSON_3,
      ICT_LESSON_4,
      ICT_LESSON_5,
    ];
    const totalTextbookItems = unit1Lessons.reduce((sum, lesson) => {
      const c = countIctTextbookItems(lesson);
      return sum + c.tfCount + c.mcqCount + c.gradedShortAnswerCount;
    }, 0);
    expect(totalTextbookItems).toBe(203);
  });

  it('resolves ICT_PREP3_TERM1_PACK (Units 1 & 2) via registry and CourseBundle, maps 100% of examBank sections, and counts 305 textbook items (203 U1 + 102 U2)', () => {
    expect(UNIT1_ICT_PACK).toMatchObject({
      id: 'ict-p3t1-u1',
      number: 1,
      title: 'الذكاء الاصطناعي ولغات البرمجة',
      textbookPages: 'ص ٤–٦٣ (PDF ٤–٦٣)',
    });
    expect(UNIT1_ICT_PACK.mediaAssets).toHaveLength(45);
    expect(UNIT1_ICT_PACK.lessons).toEqual([
      ICT_LESSON_1,
      ICT_LESSON_2,
      ICT_LESSON_3,
      ICT_LESSON_4,
      ICT_LESSON_5,
    ]);
    expect(UNIT1_ICT_PACK.examBank).toBe(UNIT1_ICT_EXAM_BANK);

    expect(UNIT2_ICT_PACK).toMatchObject({
      id: 'ict-p3t1-u2',
      number: 2,
      title: 'الذكاء الاصطناعي والأمن السيبراني',
      textbookPages: 'ص ٦٤–٩٥ (PDF ٦٤–٩٥)',
    });
    expect(UNIT2_ICT_PACK.mediaAssets).toHaveLength(36);
    expect(UNIT2_ICT_PACK.lessons).toEqual([
      ICT_U2_LESSON_1,
      ICT_U2_LESSON_2,
      ICT_U2_LESSON_3,
      ICT_U2_LESSON_4,
    ]);
    expect(UNIT2_ICT_PACK.examBank).toBe(UNIT2_ICT_EXAM_BANK);

    expect(ICT_PREP3_TERM1_PACK).toMatchObject({
      id: 'prep3-term1-ict',
      courseId: 'prep3-term1-ict',
      grade: 'الصف الثالث الإعدادي',
      term: 'الفصل الدراسي الأول',
    });
    expect(ICT_PREP3_TERM1_PACK.mediaAssets).toEqual([
      ...(UNIT1_ICT_PACK.mediaAssets ?? []),
      ...(UNIT2_ICT_PACK.mediaAssets ?? []),
    ]);
    expect(ICT_PREP3_TERM1_PACK.mediaAssets).toHaveLength(81);
    expect(ICT_PREP3_TERM1_PACK.units).toEqual([UNIT1_ICT_PACK, UNIT2_ICT_PACK]);

    expect(getCoursePackById('prep3-term1-ict')).toBe(ICT_PREP3_TERM1_PACK);
    expect(validateCoursePack(ICT_PREP3_TERM1_PACK)).toEqual([]);

    const bundle = getCourseBundleById('prep3-term1-ict');
    expect(bundle).toBeDefined();
    expect(bundle?.coursePack).toBe(ICT_PREP3_TERM1_PACK);
    expect(bundle?.flashcards).toEqual([...ALL_ICT_U1_FLASHCARDS, ...ALL_ICT_U2_FLASHCARDS]);
    expect(bundle?.examBank).toEqual([...UNIT1_ICT_EXAM_BANK, ...UNIT2_ICT_EXAM_BANK]);

    const registeredLessons = getAllLessons('prep3-term1-ict');
    expect(registeredLessons.map((l) => l.id)).toEqual([
      ...ICT_U1_LESSON_IDS,
      ...ICT_U2_LESSON_IDS,
    ]);

    const sectionIdsByLesson = new Map<string, Set<string>>();
    for (const lesson of registeredLessons) {
      sectionIdsByLesson.set(
        lesson.id,
        new Set(lesson.sections.map((section) => section.id)),
      );
    }

    for (const q of [...UNIT1_ICT_EXAM_BANK, ...UNIT2_ICT_EXAM_BANK]) {
      const lessonSections = sectionIdsByLesson.get(q.lessonId);
      expect(lessonSections, `Missing lesson ${q.lessonId} for ${q.id}`).toBeDefined();
      expect(
        lessonSections!.has(q.sectionId),
        `Missing section ${q.sectionId} inside ${q.lessonId} for ${q.id}`,
      ).toBe(true);
    }

    let tfTotal = 0;
    let mcqTotal = 0;
    let saTotal = 0;
    for (const lesson of registeredLessons) {
      const counts = countIctTextbookItems(lesson);
      tfTotal += counts.tfCount;
      mcqTotal += counts.mcqCount;
      saTotal += counts.gradedShortAnswerCount;
    }

    expect(tfTotal).toBe(137);
    expect(mcqTotal).toBe(158);
    expect(saTotal).toBe(10);
    expect(tfTotal + mcqTotal + saTotal).toBe(305);
  });

  it('enforces final fix wave regressions: L4 quickChips else:, plain RTL circle formula, and fullStdout loop checks', async () => {
    const { evaluateStdoutCheck } = await import('@/lib/python/skulptRunner');

    // L4 cl-grade includes '        else:' in quickChips and uses fullStdout on multi-line checks
    const l4s4 = ICT_LESSON_4.sections.find((s) => s.id === 'ict-p3t1-u1-l4-s4');
    const l4Model = l4s4?.tiles.find((t) => t.id === 'ict-t-u1-l4-s4-model');
    expect(l4Model?.type).toBe('richText');
    if (l4Model?.type === 'richText') {
      expect(l4Model.data.body).toContain('**مساحة الدائرة = π × نصف القطر × نصف القطر**');
      expect(l4Model.data.body).not.toContain('\\text{');
    }

    const l4Grade = l4s4?.tiles.find((t) => t.id === 'ict-t-u1-l4-s4-cl-grade');
    expect(l4Grade?.type).toBe('codeLab');
    if (l4Grade?.type === 'codeLab') {
      expect(l4Grade.data.quickChips).toContain('        else:');
      for (const chk of l4Grade.data.checks) {
        expect(chk.fullStdout).toBe(true);
      }
      expect(evaluateStdoutCheck('Excellent\nFail\n', l4Grade.data.checks[0]!, true).passed).toBe(
        true,
      );
      expect(
        evaluateStdoutCheck('Excellent\nFail\nExtra\n', l4Grade.data.checks[0]!, true).passed,
      ).toBe(false);
      expect(
        evaluateStdoutCheck('Extra\nExcellent\nFail\n', l4Grade.data.checks[0]!, true).passed,
      ).toBe(false);
    }

    // L1 checks require fullStdout matches and reject extra loop lines & numeric suffixes
    const l1s3 = ICT_LESSON_1.sections.find((s) => s.id === 'ict-p3t1-u1-l1-s3');
    const l1Area = l1s3?.tiles.find((t) => t.id === 'ict-t-u1-l1-s3-cl-area');
    const l1Avg = l1s3?.tiles.find((t) => t.id === 'ict-t-u1-l1-s3-cl-avg');
    const l1s4 = ICT_LESSON_1.sections.find((s) => s.id === 'ict-p3t1-u1-l1-s4');
    const l1Sum = l1s4?.tiles.find((t) => t.id === 'ict-t-u1-l1-s4-cl-sum');
    if (l1Area?.type === 'codeLab' && l1Avg?.type === 'codeLab' && l1Sum?.type === 'codeLab') {
      for (const chk of [...l1Area.data.checks, ...l1Avg.data.checks, ...l1Sum.data.checks]) {
        expect(chk.fullStdout).toBe(true);
      }
      expect(evaluateStdoutCheck('Area = 20.0\n', l1Area.data.checks[0]!, true).passed).toBe(true);
      expect(evaluateStdoutCheck('Area = 20.05\n', l1Area.data.checks[0]!, true).passed).toBe(false);
      expect(evaluateStdoutCheck('Average = 85.0\n', l1Avg.data.checks[0]!, true).passed).toBe(true);
      expect(evaluateStdoutCheck('99\nAverage = 85.0\n', l1Avg.data.checks[0]!, true).passed).toBe(false);
      expect(evaluateStdoutCheck('15\n', l1Sum.data.checks[0]!, true).passed).toBe(true);
      expect(evaluateStdoutCheck('Sum = 15\n', l1Sum.data.checks[0]!, true).passed).toBe(true);
      expect(evaluateStdoutCheck('1\n3\n6\n10\n15\n', l1Sum.data.checks[0]!, true).passed).toBe(false);
      expect(evaluateStdoutCheck('150\n', l1Sum.data.checks[0]!, true).passed).toBe(false);
    }

    // L2 loop checks enforce fullStdout and reject over-printing
    const l2s4 = ICT_LESSON_2.sections.find((s) => s.id === 'ict-p3t1-u1-l2-s4');
    const l2Fill = l2s4?.tiles.find((t) => t.id === 'ict-t-u1-l2-s4-cl-fill');
    expect(l2Fill?.type).toBe('codeLab');
    if (l2Fill?.type === 'codeLab') {
      const chk = l2Fill.data.checks[0]!;
      expect(chk.fullStdout).toBe(true);
      expect(evaluateStdoutCheck('Hello\n'.repeat(5), chk, true).passed).toBe(true);
      expect(evaluateStdoutCheck('Hello\n'.repeat(6), chk, true).passed).toBe(false);
    }

    const l2Free = l2s4?.tiles.find((t) => t.id === 'ict-t-u1-l2-s4-cl-free');
    expect(l2Free?.type).toBe('codeLab');
    if (l2Free?.type === 'codeLab') {
      for (const chk of l2Free.data.checks) {
        expect(chk.fullStdout).toBe(true);
      }
      expect(evaluateStdoutCheck('Found\n', l2Free.data.checks[0]!, true).passed).toBe(true);
      expect(evaluateStdoutCheck('Found\nExtra\n', l2Free.data.checks[0]!, true).passed).toBe(
        false,
      );
      expect(
        evaluateStdoutCheck('Not found\nFound\n', l2Free.data.checks[0]!, true).passed,
      ).toBe(false);
    }

    // L3 password checker uses fullStdout on multi-line checks
    const l3s3 = ICT_LESSON_3.sections.find((s) => s.id === 'ict-p3t1-u1-l3-s3');
    const l3Pw = l3s3?.tiles.find((t) => t.id === 'ict-t-u1-l3-s3-cl-pw');
    expect(l3Pw?.type).toBe('codeLab');
    if (l3Pw?.type === 'codeLab') {
      for (const chk of l3Pw.data.checks) {
        expect(chk.fullStdout).toBe(true);
      }
      expect(evaluateStdoutCheck('4\nVery Strong\n', l3Pw.data.checks[0]!, true).passed).toBe(true);
      expect(
        evaluateStdoutCheck('4\nVery Strong\nExtra\n', l3Pw.data.checks[0]!, true).passed,
      ).toBe(false);
      expect(
        evaluateStdoutCheck('Noise\n4\nVery Strong\n', l3Pw.data.checks[0]!, true).passed,
      ).toBe(false);
    }
  });

  it('wires coverImage/heroBanner, 2 mid-lesson figures, and closing reviewMap (mindmap + infographic + audio + video) for all 5 ICT lessons', () => {
    const lessons = [ICT_LESSON_1, ICT_LESSON_2, ICT_LESSON_3, ICT_LESSON_4, ICT_LESSON_5];
    for (let idx = 0; idx < lessons.length; idx++) {
      const lesson = lessons[idx]!;
      const n = idx + 1;
      const declared = new Set(lesson.mediaAssets ?? []);
      expect(declared.size).toBe(9);
      expect(lesson.coverImage).toBe(`ict/u1/cover-l${n}.png`);
      expect(declared.has(lesson.coverImage)).toBe(true);

      const hero = lesson.sections[0]?.tiles.find((t) => t.type === 'heroBanner');
      expect(hero?.type).toBe('heroBanner');
      if (hero?.type === 'heroBanner') {
        expect(hero.data.image).toBe(lesson.coverImage);
      }

      const closingSection = lesson.sections[lesson.sections.length - 1]!;
      expect(closingSection.kind).toBe('reviewMap');

      const earlierFigs = lesson.sections
        .slice(0, -1)
        .flatMap((s) => s.tiles)
        .filter((t) => t.type === 'imageTile');
      expect(earlierFigs.length).toBe(2);
      for (const fig of earlierFigs) {
        if (fig.type === 'imageTile') {
          expect(fig.data.zoomable).toBe(true);
          expect(declared.has(fig.data.src)).toBe(true);
        }
      }

      const closingMindmap = closingSection.tiles.find(
        (t) => t.type === 'imageTile' && t.data.kind === 'mindmap',
      );
      expect(closingMindmap?.type).toBe('imageTile');
      if (closingMindmap?.type === 'imageTile') {
        expect(closingMindmap.data.branches).toHaveLength(6);
        expect(closingMindmap.data.src).toBe(`ict/u1/mindmap-l${n}.png`);
        expect(declared.has(closingMindmap.data.src)).toBe(true);
      }

      const closingInfographic = closingSection.tiles.find(
        (t) => t.type === 'imageTile' && t.data.kind === 'infographic',
      );
      expect(closingInfographic?.type).toBe('imageTile');
      if (closingInfographic?.type === 'imageTile') {
        expect(closingInfographic.data.src).toBe(`ict/u1/infographic-l${n}.png`);
        expect(declared.has(closingInfographic.data.src)).toBe(true);
      }

      const players = closingSection.tiles.filter((t) => t.type === 'mediaPlayer');
      expect(players).toHaveLength(2);
      const audio = players.find((p) => p.type === 'mediaPlayer' && p.data.kind === 'audio');
      const video = players.find((p) => p.type === 'mediaPlayer' && p.data.kind === 'video');
      expect(audio?.type).toBe('mediaPlayer');
      expect(video?.type).toBe('mediaPlayer');
      if (audio?.type === 'mediaPlayer') {
        expect(audio.data.src).toBe(`ict/u1/summary-l${n}.mp3`);
        expect(audio.data.vttSrc).toBe(`ict/u1/summary-l${n}.vtt`);
        expect(audio.data.durationSec).toBeGreaterThan(0);
        expect((audio.data.transcript ?? '').trim().length).toBeGreaterThan(20);
        expect(audio.data.transcript ?? '').toContain('\n');
        expect(audio.data.transcript ?? '').not.toContain('\\n');
        expect(declared.has(audio.data.src)).toBe(true);
        expect(declared.has(audio.data.vttSrc!)).toBe(true);
      }
      if (video?.type === 'mediaPlayer') {
        expect(video.data.src).toBe(`ict/u1/video-l${n}.mp4`);
        expect(video.data.vttSrc).toBe(`ict/u1/video-l${n}.vtt`);
        expect(video.data.poster).toBe(`ict/u1/cover-l${n}.png`);
        expect(video.data.aspect).toBe('landscape');
        expect(video.data.durationSec).toBeGreaterThan(0);
        expect((video.data.transcript ?? '').trim().length).toBeGreaterThan(20);
        expect(video.data.transcript ?? '').toContain('\n');
        expect(video.data.transcript ?? '').not.toContain('\\n');
        expect(declared.has(video.data.src)).toBe(true);
        expect(declared.has(video.data.vttSrc!)).toBe(true);
        expect(declared.has(video.data.poster!)).toBe(true);
      }

      expect(BANNED_TERM_RE.test(JSON.stringify(closingSection))).toBe(false);
    }
  });
});

describe('ICT Prep 3 Term 1 Unit 2 — Flashcards, Exam Bank, Skulpt & Textbook Parity', () => {
  it('validates ICT Unit 2 flashcards (33 cards) and UNIT2_ICT_EXAM_BANK (32 items)', () => {
    const perLessonArrays = [
      { lessonId: 'ict-p3t1-u2-l1', cards: ICT_U2_L1_FLASHCARDS, expected: 9 },
      { lessonId: 'ict-p3t1-u2-l2', cards: ICT_U2_L2_FLASHCARDS, expected: 8 },
      { lessonId: 'ict-p3t1-u2-l3', cards: ICT_U2_L3_FLASHCARDS, expected: 8 },
      { lessonId: 'ict-p3t1-u2-l4', cards: ICT_U2_L4_FLASHCARDS, expected: 8 },
    ];
    expect(ALL_ICT_U2_FLASHCARDS).toHaveLength(33);

    const seenFcIds = new Set<string>();
    for (const { lessonId, cards, expected } of perLessonArrays) {
      expect(cards).toHaveLength(expected);
      for (const card of cards) {
        expect(isSafeBlockId(card.id)).toBe(true);
        expect(card.id.length).toBeLessThanOrEqual(64);
        expect(seenFcIds.has(card.id)).toBe(false);
        seenFcIds.add(card.id);
        expect(card.courseId).toBe('prep3-term1-ict');
        expect(card.unitId).toBe('ict-p3t1-u2');
        expect(card.lessonId).toBe(lessonId);
        const serialized = JSON.stringify(card);
        expect(serialized).not.toMatch(BANNED_TERM_RE);
        expect(serialized).not.toMatch(FAKE_TERM2_RE);
      }
    }

    expect(UNIT2_ICT_EXAM_BANK).toHaveLength(32);
    const kindCounts = new Map<string, number>();
    const seenExamIds = new Set<string>();
    for (const q of UNIT2_ICT_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExamIds.has(q.id)).toBe(false);
      seenExamIds.add(q.id);
      expect(ICT_U2_LESSON_IDS).toContain(q.lessonId);
      kindCounts.set(q.kind, (kindCounts.get(q.kind) ?? 0) + 1);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);
      const serialized = JSON.stringify(q);
      expect(serialized).not.toMatch(BANNED_TERM_RE);
      expect(serialized).not.toMatch(FAKE_TERM2_RE);
    }
    expect(kindCounts.get('mcq')).toBe(24);
    expect(kindCounts.get('matching')).toBe(4);
    expect(kindCounts.get('sorting')).toBe(4);
  });

  it('Lesson 2.1 satisfies real Skulpt execution, linearModel sim, Known-to-Unknown, fading, w/b consistency, and 20 T/F + 20 MCQ + 1 SA = 41', async () => {
    await verifyIctLessonContract(ICT_U2_LESSON_1, {
      unitNumber: 2,
      order: 1,
      expectedTfCount: 20,
      expectedMcqCount: 20,
      forbidNonTextbookMethodsInCoreChecks: true,
      forbiddenRegexes: [
        /\belif\b/,
        /\bwhile\b/,
        /\btry\s*:/,
        /\bexcept\b/,
        /\bValueError\b/,
        /\bZeroDivisionError\b/,
        /\[|\]/,
      ],
    });

    expect(ICT_U2_LESSON_1.prevLessonId).toBe('ict-p3t1-u1-l5');
    expect(ICT_U2_LESSON_1.nextLessonId).toBe('ict-p3t1-u2-l2');
    expect(ICT_U2_LESSON_1.coverImage).toBe('ict/u2/cover-l1.png');
    expect(ICT_U2_LESSON_1.mediaAssets ?? []).toHaveLength(9);
    const l1Counts = countIctTextbookItems(ICT_U2_LESSON_1);
    expect(l1Counts).toEqual({ tfCount: 20, mcqCount: 20, gradedShortAnswerCount: 1 });

    const serialized = JSON.stringify(ICT_U2_LESSON_1);
    expect(serialized).not.toMatch(BANNED_TERM_RE);
    expect(serialized).not.toMatch(FAKE_TERM2_RE);
    expect(serialized).toContain('y = 8x + 20');
    expect(serialized).toContain('linearModel');
    expect(serialized).not.toContain('\\n> **تنبيه');
    expect(ICT_U2_L1_RUBRIC_ACTIVITY.questionId).toBe('ict-q-u2-l1-s5-linear-model');
  });

  it('Lessons 2.2, 2.3, and 2.4 satisfy exact textbook counts (11, 11, 39), interactive sims, rubrics, and Unit 2 total = 102', () => {
    expect(countIctTextbookItems(ICT_U2_LESSON_2)).toEqual({
      tfCount: 0,
      mcqCount: 10,
      gradedShortAnswerCount: 1,
    });
    expect(ICT_U2_LESSON_2.prevLessonId).toBe('ict-p3t1-u2-l1');
    expect(ICT_U2_LESSON_2.nextLessonId).toBe('ict-p3t1-u2-l3');
    expect(ICT_U2_L2_RUBRIC_ACTIVITY.questionId).toBe('ict-q-u2-l2-s4-ip-privacy');
    for (const sec of ICT_U2_LESSON_2.sections) {
      for (const tile of sec.tiles) {
        if (tile.type === 'mcqQuestion') {
          for (const opt of tile.data.options) {
            expect(opt.text).not.toMatch(/^(?:أ|ب|ج|د)\. /);
          }
        }
      }
    }

    expect(countIctTextbookItems(ICT_U2_LESSON_3)).toEqual({
      tfCount: 0,
      mcqCount: 10,
      gradedShortAnswerCount: 1,
    });
    expect(ICT_U2_LESSON_3.prevLessonId).toBe('ict-p3t1-u2-l2');
    expect(ICT_U2_LESSON_3.nextLessonId).toBe('ict-p3t1-u2-l4');
    const l3Serialized = JSON.stringify(ICT_U2_LESSON_3);
    expect(l3Serialized).toContain('PUBG');
    expect(l3Serialized).not.toContain('Pabg');
    expect(ICT_U2_L3_RUBRIC_ACTIVITY.questionId).toBe('ict-q-u2-l3-s4-parental-controls');

    expect(countIctTextbookItems(ICT_U2_LESSON_4)).toEqual({
      tfCount: 18,
      mcqCount: 19,
      gradedShortAnswerCount: 2,
    });
    expect(ICT_U2_LESSON_4.prevLessonId).toBe('ict-p3t1-u2-l3');
    expect(ICT_U2_LESSON_4.nextLessonId).toBeUndefined();
    const l4Serialized = JSON.stringify(ICT_U2_LESSON_4);
    for (const tool of [
      'Deepware Scanner',
      'Sensity AI',
      'Hive Moderation',
      'In VID',
      'Microsoft Video Authenticator',
    ]) {
      expect(l4Serialized).toContain(tool);
    }
    expect(l4Serialized).toContain('gansArena');
    expect(ICT_U2_L4_RUBRIC_TRAINING.questionId).toBe('ict-q-u2-l4-s4-suspicious-video');
    expect(ICT_U2_L4_RUBRIC_ACTIVITY.questionId).toBe('ict-q-u2-l4-s4-deepfake-analysis');

    const u2Total = [
      ICT_U2_LESSON_1,
      ICT_U2_LESSON_2,
      ICT_U2_LESSON_3,
      ICT_U2_LESSON_4,
    ].reduce((sum, lesson) => {
      const c = countIctTextbookItems(lesson);
      return sum + c.tfCount + c.mcqCount + c.gradedShortAnswerCount;
    }, 0);
    expect(u2Total).toBe(102);

    for (const lesson of [ICT_U2_LESSON_2, ICT_U2_LESSON_3, ICT_U2_LESSON_4]) {
      expect(lesson.coverImage).toMatch(/^ict\/u2\/cover-l[234]\.png$/);
      expect(lesson.mediaAssets ?? []).toHaveLength(9);
      const serialized = JSON.stringify(lesson);
      expect(serialized).not.toMatch(BANNED_TERM_RE);
      expect(serialized).not.toMatch(FAKE_TERM2_RE);
    }
  });

  it('wires coverImage/heroBanner, 2 mid-lesson figures, and closing reviewMap (mindmap + infographic + audio + video) for all 4 ICT Unit 2 lessons', () => {
    const lessons = [ICT_U2_LESSON_1, ICT_U2_LESSON_2, ICT_U2_LESSON_3, ICT_U2_LESSON_4];
    for (let idx = 0; idx < lessons.length; idx++) {
      const lesson = lessons[idx]!;
      const n = idx + 1;
      const declared = new Set(lesson.mediaAssets ?? []);
      expect(declared.size).toBe(9);
      expect(lesson.coverImage).toBe(`ict/u2/cover-l${n}.png`);
      expect(declared.has(lesson.coverImage)).toBe(true);

      const hero = lesson.sections[0]?.tiles.find((t) => t.type === 'heroBanner');
      expect(hero?.type).toBe('heroBanner');
      if (hero?.type === 'heroBanner') {
        expect(hero.data.image).toBe(lesson.coverImage);
      }

      const closingSection = lesson.sections[lesson.sections.length - 1]!;
      expect(closingSection.kind).toBe('reviewMap');

      const earlierFigs = lesson.sections
        .slice(0, -1)
        .flatMap((s) => s.tiles)
        .filter((t) => t.type === 'imageTile');
      expect(earlierFigs).toHaveLength(2);
      for (const fig of earlierFigs) {
        if (fig.type === 'imageTile') {
          expect(fig.data.zoomable).toBe(true);
          expect(declared.has(fig.data.src)).toBe(true);
        }
      }

      const closingMindmap = closingSection.tiles.find(
        (t) => t.type === 'imageTile' && t.data.kind === 'mindmap',
      );
      expect(closingMindmap?.type).toBe('imageTile');
      if (closingMindmap?.type === 'imageTile') {
        expect(closingMindmap.data.branches).toHaveLength(6);
        expect(closingMindmap.data.src).toBe(`ict/u2/mindmap-l${n}.png`);
        expect(declared.has(closingMindmap.data.src)).toBe(true);
      }

      const closingInfographic = closingSection.tiles.find(
        (t) => t.type === 'imageTile' && t.data.kind === 'infographic',
      );
      expect(closingInfographic?.type).toBe('imageTile');
      if (closingInfographic?.type === 'imageTile') {
        expect(closingInfographic.data.src).toBe(`ict/u2/infographic-l${n}.png`);
        expect(declared.has(closingInfographic.data.src)).toBe(true);
      }

      const players = closingSection.tiles.filter((t) => t.type === 'mediaPlayer');
      expect(players).toHaveLength(2);
      const audio = players.find((p) => p.type === 'mediaPlayer' && p.data.kind === 'audio');
      const video = players.find((p) => p.type === 'mediaPlayer' && p.data.kind === 'video');
      expect(audio?.type).toBe('mediaPlayer');
      expect(video?.type).toBe('mediaPlayer');
      if (audio?.type === 'mediaPlayer') {
        expect(audio.data.src).toBe(`ict/u2/summary-l${n}.mp3`);
        expect(audio.data.vttSrc).toBe(`ict/u2/summary-l${n}.vtt`);
        expect(audio.data.durationSec).toBeGreaterThan(0);
        expect((audio.data.transcript ?? '').trim().length).toBeGreaterThan(20);
        expect(audio.data.transcript ?? '').toContain('\n');
        expect(audio.data.transcript ?? '').not.toContain('\\n');
        expect(declared.has(audio.data.src)).toBe(true);
        expect(declared.has(audio.data.vttSrc!)).toBe(true);
      }
      if (video?.type === 'mediaPlayer') {
        expect(video.data.src).toBe(`ict/u2/video-l${n}.mp4`);
        expect(video.data.vttSrc).toBe(`ict/u2/video-l${n}.vtt`);
        expect(video.data.poster).toBe(`ict/u2/cover-l${n}.png`);
        expect(video.data.aspect).toBe('landscape');
        expect(video.data.durationSec).toBeGreaterThan(0);
        expect((video.data.transcript ?? '').trim().length).toBeGreaterThan(20);
        expect(video.data.transcript ?? '').toContain('\n');
        expect(video.data.transcript ?? '').not.toContain('\\n');
        expect(declared.has(video.data.src)).toBe(true);
        expect(declared.has(video.data.vttSrc!)).toBe(true);
        expect(declared.has(video.data.poster!)).toBe(true);
      }

      expect(BANNED_TERM_RE.test(JSON.stringify(closingSection))).toBe(false);
    }
  });
});
