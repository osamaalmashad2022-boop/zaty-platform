'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { CourseBundle } from '@/types/curriculum';
import {
  getStoredActiveCourseId,
  setStoredActiveCourseId,
} from '@/content/catalog';

export interface UseResolvedCourseBundleResult {
  activeBundle: CourseBundle;
  selectCourse: (courseId: string) => void;
}

/**
 * Resolves the active CourseBundle on the client using `?course=` query parameters
 * and localStorage persistence while staying SSR/static-export hydration safe.
 */
export function useResolvedCourseBundle(
  defaultBundle: CourseBundle,
  courseBundles?: CourseBundle[],
): UseResolvedCourseBundleResult {
  const searchParams = useSearchParams();
  const queryCourseId = searchParams?.get('course')?.trim() || undefined;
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

  useEffect(() => {
    const stored = getStoredActiveCourseId();
    if (stored) {
      setStoredCourseId(stored);
    }
  }, []);

  useEffect(() => {
    if (!queryCourseId) return;
    const matched = bundlePool.some(
      (bundle) => bundle.coursePack.courseId === queryCourseId,
    );
    if (matched) {
      setStoredActiveCourseId(queryCourseId);
      setStoredCourseId(queryCourseId);
    }
  }, [bundlePool, queryCourseId]);

  const activeBundle = useMemo(() => {
    const requestedId = queryCourseId ?? storedCourseId;
    if (requestedId) {
      const match = bundlePool.find(
        (bundle) => bundle.coursePack.courseId === requestedId,
      );
      if (match) return match;
    }
    return defaultBundle;
  }, [bundlePool, defaultBundle, queryCourseId, storedCourseId]);

  const selectCourse = useCallback(
    (courseId: string) => {
      const match = bundlePool.find(
        (bundle) => bundle.coursePack.courseId === courseId,
      );
      if (!match) return;
      setStoredActiveCourseId(courseId);
      setStoredCourseId(courseId);
    },
    [bundlePool],
  );

  return { activeBundle, selectCourse };
}
