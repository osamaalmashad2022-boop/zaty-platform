'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { CourseBundle, CourseManifest } from '@/types/curriculum';
import {
  COURSE_CATALOG,
  getStoredActiveCourseId,
  setStoredActiveCourseId,
} from '@/content/catalog';

export interface UseResolvedCourseBundleOptions {
  catalogCourses?: CourseManifest[];
  unitId?: string;
}

export interface UseResolvedCourseBundleResult {
  activeBundle: CourseBundle;
  selectCourse: (courseId: string) => void;
}

/**
 * Resolves the active CourseBundle on the client using `?course=` query parameters,
 * unit ownership (`?unit=` / `unitId`), and localStorage persistence while staying
 * SSR/static-export hydration safe.
 */
export function useResolvedCourseBundle(
  defaultBundle: CourseBundle,
  courseBundles?: CourseBundle[],
  options?: UseResolvedCourseBundleOptions,
): UseResolvedCourseBundleResult {
  const searchParams = useSearchParams();
  const queryCourseId = searchParams?.get('course')?.trim() || undefined;
  const effectiveUnitId =
    options?.unitId?.trim() || searchParams?.get('unit')?.trim() || undefined;
  const effectiveCatalog = options?.catalogCourses ?? COURSE_CATALOG;
  const [storedCourseId, setStoredCourseId] = useState<string | undefined>(undefined);

  const bundlePool = useMemo(() => {
    if (!courseBundles || courseBundles.length === 0) {
      return [defaultBundle];
    }
    const hasDefault = courseBundles.some(
      (bundle) => bundle.coursePack.courseId === defaultBundle.coursePack.courseId,
    );
    return hasDefault ? courseBundles : [defaultBundle, ...courseBundles];
  }, [courseBundles, defaultBundle]);

  const isCourseAvailable = useCallback(
    (courseId: string): boolean => {
      const manifest = effectiveCatalog.find(
        (c) => c.id === courseId || c.packId === courseId,
      );
      if (manifest) {
        return manifest.status === 'available';
      }
      return courseId === defaultBundle.coursePack.courseId;
    },
    [defaultBundle.coursePack.courseId, effectiveCatalog],
  );

  useEffect(() => {
    const stored = getStoredActiveCourseId(effectiveCatalog);
    if (stored && bundlePool.some((b) => b.coursePack.courseId === stored)) {
      setStoredCourseId(stored);
    } else {
      setStoredCourseId(undefined);
    }
  }, [bundlePool, effectiveCatalog]);

  useEffect(() => {
    if (!queryCourseId) return;
    const matched =
      isCourseAvailable(queryCourseId) &&
      bundlePool.some((bundle) => bundle.coursePack.courseId === queryCourseId);
    if (matched) {
      setStoredActiveCourseId(queryCourseId, effectiveCatalog);
      setStoredCourseId(queryCourseId);
    }
  }, [bundlePool, effectiveCatalog, isCourseAvailable, queryCourseId]);

  const activeBundle = useMemo(() => {
    if (queryCourseId && isCourseAvailable(queryCourseId)) {
      const explicitMatch = bundlePool.find(
        (bundle) => bundle.coursePack.courseId === queryCourseId,
      );
      if (explicitMatch) return explicitMatch;
    }

    if (effectiveUnitId) {
      const unitOwnerMatch = bundlePool.find(
        (bundle) =>
          isCourseAvailable(bundle.coursePack.courseId) &&
          bundle.coursePack.units.some((u) => u.id === effectiveUnitId),
      );
      if (unitOwnerMatch) return unitOwnerMatch;
    }

    if (storedCourseId && isCourseAvailable(storedCourseId)) {
      const storedMatch = bundlePool.find(
        (bundle) => bundle.coursePack.courseId === storedCourseId,
      );
      if (storedMatch) return storedMatch;
    }

    return defaultBundle;
  }, [
    bundlePool,
    defaultBundle,
    effectiveUnitId,
    isCourseAvailable,
    queryCourseId,
    storedCourseId,
  ]);

  const selectCourse = useCallback(
    (courseId: string) => {
      if (!isCourseAvailable(courseId)) return;
      const match = bundlePool.find(
        (bundle) => bundle.coursePack.courseId === courseId,
      );
      if (!match) return;
      setStoredActiveCourseId(courseId, effectiveCatalog);
      setStoredCourseId(courseId);
    },
    [bundlePool, effectiveCatalog, isCourseAvailable],
  );

  return { activeBundle, selectCourse };
}
