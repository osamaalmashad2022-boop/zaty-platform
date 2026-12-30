import { isTrackedTile } from '@/lib/storage/progress';
import type { CourseBundle, CoursePack } from '@/types/curriculum';
import {
  getAllCoursePacks,
  getCoursePackById,
  getExamBankForCourse,
  getFlashcardsForCourse,
} from './index';
import { assertValidCoursePack } from './validation';

interface SlimShellOptions {
  includeSections: boolean;
  includeTrackedTileIds: boolean;
  includeMediaAssets: boolean;
  includeSummary: boolean;
}

function slimCoursePackForShell(
  pack: CoursePack,
  options: SlimShellOptions,
): CoursePack {
  return {
    id: pack.id,
    courseId: pack.courseId,
    title: pack.title,
    grade: pack.grade,
    term: pack.term,
    ...(options.includeMediaAssets && pack.mediaAssets
      ? { mediaAssets: pack.mediaAssets }
      : {}),
    units: pack.units.map((unit) => ({
      id: unit.id,
      number: unit.number,
      title: unit.title,
      description: options.includeSummary ? unit.description : '',
      ...(options.includeSummary && unit.textbookPages
        ? { textbookPages: unit.textbookPages }
        : {}),
      ...(options.includeMediaAssets && unit.mediaAssets
        ? { mediaAssets: unit.mediaAssets }
        : {}),
      examBank: [],
      lessons: unit.lessons.map((lesson) => ({
        id: lesson.id,
        courseId: lesson.courseId,
        unitId: lesson.unitId,
        order: lesson.order,
        title: lesson.title,
        ...(options.includeSummary && lesson.subtitle
          ? { subtitle: lesson.subtitle }
          : {}),
        durationMin: lesson.durationMin,
        contentVersion: lesson.contentVersion,
        coverImage: options.includeSummary ? lesson.coverImage : '',
        summary: options.includeSummary ? lesson.summary : '',
        objectives: [],
        ...(lesson.nextLessonId ? { nextLessonId: lesson.nextLessonId } : {}),
        ...(lesson.prevLessonId ? { prevLessonId: lesson.prevLessonId } : {}),
        ...(options.includeMediaAssets && lesson.mediaAssets
          ? { mediaAssets: lesson.mediaAssets }
          : {}),
        flashcards: [],
        sections: options.includeSections
          ? lesson.sections.map((section) => ({
              id: section.id,
              title: section.title,
              kind: section.kind,
              tiles: [],
              ...(options.includeTrackedTileIds
                ? {
                    trackedTileIds: Array.isArray(section.trackedTileIds)
                      ? section.trackedTileIds
                      : section.tiles.filter(isTrackedTile).map((t) => t.id),
                  }
                : {}),
            }))
          : [],
      })),
    })),
  };
}

let cachedAllBundles: CourseBundle[] | null = null;
let cachedShellBundles: CourseBundle[] | null = null;
let cachedReviewBundles: CourseBundle[] | null = null;
let cachedExamBundles: CourseBundle[] | null = null;
const cachedLessonShells = new Map<string, CoursePack>();

/**
 * Wraps a CoursePack together with its flashcards and exam bank into a unified CourseBundle.
 */
export function toCourseBundle(coursePack: CoursePack): CourseBundle {
  const validatedPack = assertValidCoursePack(coursePack);
  return {
    coursePack: validatedPack,
    flashcards: getFlashcardsForCourse(validatedPack.courseId),
    examBank: getExamBankForCourse(validatedPack.courseId),
  };
}

/**
 * Returns the full CourseBundle (CoursePack + flashcards + examBank) for a registered courseId.
 */
export function getCourseBundleById(courseId: string): CourseBundle | undefined {
  const pack = getCoursePackById(courseId);
  if (!pack) return undefined;
  return (
    getAllCourseBundles().find((b) => b.coursePack.courseId === pack.courseId) ??
    toCourseBundle(pack)
  );
}

/**
 * Returns CourseBundles for every registered CoursePack so client pages can switch
 * courses instantaneously without server roundtrips or extra offline fetches.
 */
export function getAllCourseBundles(): CourseBundle[] {
  if (!cachedAllBundles) {
    // Registry entries in src/content/index.ts are already validated at startup via assertValidCoursePack.
    cachedAllBundles = getAllCoursePacks().map((pack) => ({
      coursePack: pack,
      flashcards: getFlashcardsForCourse(pack.courseId),
      examBank: getExamBankForCourse(pack.courseId),
    }));
  }
  return cachedAllBundles;
}

/**
 * Lightweight CourseBundles for Library and Progress SSR pages (strips tile payloads,
 * flashcards, and exam banks while preserving section titles, media URLs, and trackedTileIds).
 */
export function getShellCourseBundles(): CourseBundle[] {
  if (!cachedShellBundles) {
    cachedShellBundles = getAllCoursePacks().map((pack) => ({
      coursePack: slimCoursePackForShell(pack, {
        includeSections: true,
        includeTrackedTileIds: true,
        includeMediaAssets: true,
        includeSummary: true,
      }),
      flashcards: [],
      examBank: [],
    }));
  }
  return cachedShellBundles;
}

/**
 * Lightweight CourseBundles for Review SSR page (includes flashcards and course unit/lesson metadata).
 */
export function getReviewCourseBundles(): CourseBundle[] {
  if (!cachedReviewBundles) {
    cachedReviewBundles = getAllCoursePacks().map((pack) => ({
      coursePack: slimCoursePackForShell(pack, {
        includeSections: false,
        includeTrackedTileIds: false,
        includeMediaAssets: false,
        includeSummary: false,
      }),
      flashcards: getFlashcardsForCourse(pack.courseId),
      examBank: [],
    }));
  }
  return cachedReviewBundles;
}

/**
 * Lightweight CourseBundles for Exam SSR page (includes examBank and course unit/lesson metadata).
 */
export function getExamCourseBundles(): CourseBundle[] {
  if (!cachedExamBundles) {
    cachedExamBundles = getAllCoursePacks().map((pack) => ({
      coursePack: slimCoursePackForShell(pack, {
        includeSections: false,
        includeTrackedTileIds: false,
        includeMediaAssets: false,
        includeSummary: false,
      }),
      flashcards: [],
      examBank: getExamBankForCourse(pack.courseId),
    }));
  }
  return cachedExamBundles;
}

/**
 * Lightweight CoursePack shell for MindsmithLessonPlayer so only the active LessonPack
 * is serialized in full instead of all lessons in the course.
 */
export function getLessonShellCoursePack(courseId: string): CoursePack | undefined {
  const pack = getCoursePackById(courseId);
  if (!pack) return undefined;
  let shell = cachedLessonShells.get(pack.courseId);
  if (!shell) {
    shell = slimCoursePackForShell(pack, {
      includeSections: true,
      includeTrackedTileIds: true,
      includeMediaAssets: false,
      includeSummary: false,
    });
    cachedLessonShells.set(pack.courseId, shell);
  }
  return shell;
}
