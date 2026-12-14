import React, { Suspense } from 'react';
import { getActivePhase1CoursePack } from '@/content';
import { getAllCourseBundles } from '@/content/bundles';
import { LibraryClient } from './_components/LibraryClient';

export default function HomePage() {
  const coursePack = getActivePhase1CoursePack();
  const courseBundles = getAllCourseBundles();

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
      <LibraryClient coursePack={coursePack} courseBundles={courseBundles} />
    </Suspense>
  );
}
