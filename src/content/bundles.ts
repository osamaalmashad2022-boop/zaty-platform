import type { CourseBundle, CoursePack } from '@/types/curriculum';
import {
  getAllCoursePacks,
  getCoursePackById,
  getExamBankForCourse,
  getFlashcardsForCourse,
} from './index';
import { assertValidCoursePack } from './validation';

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
  return pack ? toCourseBundle(pack) : undefined;
}

/**
 * Returns CourseBundles for every registered CoursePack so client pages can switch
 * courses instantaneously without server roundtrips or extra offline fetches.
 */
export function getAllCourseBundles(): CourseBundle[] {
  return getAllCoursePacks().map(toCourseBundle);
}
