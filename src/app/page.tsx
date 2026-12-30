import React, { Suspense } from 'react';
import { getShellCourseBundles } from '@/content/bundles';
import { ACTIVE_PHASE1_COURSE_ID } from '@/content/catalog';
import { LibraryClient } from './_components/LibraryClient';

export default function HomePage() {
  const courseBundles = getShellCourseBundles();
  const defaultBundle =
    courseBundles.find((b) => b.coursePack.courseId === ACTIVE_PHASE1_COURSE_ID) ??
    courseBundles[0];

  return (
    <Suspense
      fallback={
        <div
          dir="rtl"
          className="min-h-dvh bg-[#F6FAF9] flex items-center justify-center p-6 text-sm font-semibold text-[#3B5A58]"
        >
          جارٍ تحميل مكتبة الدروس...
        </div>
      }
    >
      <LibraryClient
        coursePack={defaultBundle.coursePack}
        courseBundles={courseBundles}
      />
    </Suspense>
  );
}
