import { ACTIVE_PHASE1_COURSE_ID } from '@/content/catalog';
import { resolveMediaUrl } from '@/lib/storage/media';
import type { CoursePack, CourseProgressSummary, UnitPack } from '@/types/curriculum';

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;

const ARABIC_ORDINALS: Record<number, string> = {
  1: 'الأولى',
  2: 'الثانية',
  3: 'الثالثة',
  4: 'الرابعة',
  5: 'الخامسة',
  6: 'السادسة',
};

const ARABIC_UNIT_PLURAL_LABELS: Record<number, string> = {
  1: 'الوحدة الأولى',
  2: 'الوحدتان الأولى والثانية',
  3: 'الوحدات الثلاث',
  4: 'الوحدات الأربع',
  5: 'الوحدات الخمس',
  6: 'الوحدات الست',
};

/**
 * Converts ASCII digits 0-9 to Arabic-Indic digits deterministically across all locales.
 */
export function toArabicDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)] ?? d);
}

/**
 * Returns the Arabic feminine ordinal label for a unit number (e.g., 1 -> "الأولى").
 */
export function getArabicUnitOrdinal(unitNumber: number): string {
  return ARABIC_ORDINALS[unitNumber] ?? `رقم ${toArabicDigits(unitNumber)}`;
}

/**
 * Returns the exact Arabic plural phrase for a course's unit count (1..6, with dynamic fallback).
 */
export function getArabicUnitsCountPhrase(
  count: number,
  caseForm: 'nominative' | 'genitive' = 'nominative',
): string {
  if (count === 2) {
    return caseForm === 'genitive'
      ? 'الوحدتين الأولى والثانية'
      : 'الوحدتان الأولى والثانية';
  }
  return ARABIC_UNIT_PLURAL_LABELS[count] ?? `الوحدات (${toArabicDigits(count)})`;
}

/**
 * Computes average lesson completion percentage (0..100) for a single unit.
 */
export function computeUnitPercent(
  unit: UnitPack,
  summary: CourseProgressSummary | null,
): number {
  if (unit.lessons.length === 0) return 0;
  let sum = 0;
  for (const lesson of unit.lessons) {
    sum += summary?.lessons[lesson.id]?.percent ?? 0;
  }
  return Math.round(sum / unit.lessons.length);
}

/**
 * Builds a map from unit.id -> Set of lesson IDs inside that unit.
 */
export function buildUnitLessonMap(units: UnitPack[]): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const unit of units) {
    map.set(unit.id, new Set(unit.lessons.map((l) => l.id)));
  }
  return map;
}

/**
 * Collects unique, resolved media URLs for a single unit.
 */
export function getUnitMediaUrls(unit: UnitPack): string[] {
  const urls = new Set<string>();
  for (const asset of unit.mediaAssets ?? []) {
    const resolved = resolveMediaUrl(asset);
    if (resolved) urls.add(resolved);
  }
  for (const lesson of unit.lessons) {
    for (const asset of lesson.mediaAssets ?? []) {
      const resolved = resolveMediaUrl(asset);
      if (resolved) urls.add(resolved);
    }
  }
  return Array.from(urls);
}

/**
 * Collects unique, resolved media URLs across the entire CoursePack.
 */
export function getCourseMediaUrls(coursePack: CoursePack): string[] {
  const urls = new Set<string>();
  for (const asset of coursePack.mediaAssets ?? []) {
    const resolved = resolveMediaUrl(asset);
    if (resolved) urls.add(resolved);
  }
  for (const unit of coursePack.units) {
    for (const resolved of getUnitMediaUrls(unit)) {
      urls.add(resolved);
    }
  }
  return Array.from(urls);
}

/**
 * Builds a course-scoped query URL, omitting `?course=` for the default
 * Science course so legacy Phase 1 links stay concise and unchanged.
 */
export function buildCourseScopedHref(
  basePath: string,
  courseId?: string,
  params?: Record<string, string | undefined>,
): string {
  const query = new URLSearchParams();
  if (courseId && courseId !== ACTIVE_PHASE1_COURSE_ID) {
    query.set('course', courseId);
  }
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value.length > 0) {
        query.set(key, value);
      }
    }
  }
  const qs = query.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
