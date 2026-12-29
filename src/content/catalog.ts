import type {
  CourseGradeId,
  CourseManifest,
  CourseTermId,
  GradeCatalogItem,
  TermCatalogItem,
} from '@/types/curriculum';

export const PLATFORM_BRAND = {
  nameAr: 'ذاتي',
  nameEn: 'Zaty',
  tagline: 'منصتك للتعلّم الذاتي التفاعلي',
  fullTitle: 'ذاتي | منصتك للتعلّم الذاتي التفاعلي',
  repoSlug: 'zaty-platform',
} as const;

/**
 * Legacy default course ID preserved for backend sync & historical backup compatibility.
 */
export const DEFAULT_COURSE_ID = 'prep3-term1';

/**
 * Active default course ID for Phase 1 Science launch.
 */
export const ACTIVE_PHASE1_COURSE_ID = 'prep3-term1-science';
export const ACTIVE_COURSE_STORAGE_KEY = 'zaty_active_course_id';

export const CATALOG_GRADES: GradeCatalogItem[] = [
  {
    id: 'prep-1',
    title: 'الصف الأول الإعدادي',
    shortTitle: 'أولى إعدادي',
    stage: 'preparatory',
    order: 1,
  },
  {
    id: 'prep-2',
    title: 'الصف الثاني الإعدادي',
    shortTitle: 'تانية إعدادي',
    stage: 'preparatory',
    order: 2,
  },
  {
    id: 'prep-3',
    title: 'الصف الثالث الإعدادي',
    shortTitle: 'تالتة إعدادي',
    stage: 'preparatory',
    order: 3,
  },
  {
    id: 'sec-1',
    title: 'الصف الأول الثانوي',
    shortTitle: 'أولى ثانوي',
    stage: 'secondary',
    order: 4,
  },
];

export const CATALOG_TERMS_META: TermCatalogItem[] = [
  {
    id: 'term-1',
    title: 'الفصل الدراسي الأول',
    shortTitle: 'الترم الأول',
    order: 1,
  },
  {
    id: 'term-2',
    title: 'الفصل الدراسي الثاني',
    shortTitle: 'الترم الثاني',
    order: 2,
  },
];

export const COURSE_CATALOG: CourseManifest[] = [
  {
    id: 'prep3-term1-science',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'science',
    subjectName: 'العلوم (الترم الأول)',
    title: 'العلوم — ٣ إعدادي (الوحدات الأربع الكاملة: التفاعلات، الكهرباء، الوراثة، وتأريخ الأرض)',
    description:
      'منهج العلوم ٢٠٢٧ الكامل للصف الثالث الإعدادي: الوحدات الأربع (التفاعلات الكيميائية، الكهربية والمغناطيسية، الوراثة وتنوع الصفات والانتخاب، والسجل الحفري والأزمنة الجيولوجية) في ١٠ دروس تفاعلية تعمل بدون إنترنت.',
    status: 'available',
    access: 'free',
    unitsCount: 4,
    lessonsCount: 10,
    quizCount: 60,
    packId: 'prep3-term1-science',
  },
  {
    id: 'prep3-term1-ict',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'ict',
    subjectName: 'التكنولوجيا (ICT)',
    title: 'الكمبيوتر وتكنولوجيا المعلومات — ٣ إعدادي (الترم الأول)',
    description:
      'مسار التفكير الحاسوبي ولغة Python والذكاء الاصطناعي والأمن السيبراني للمتعلم في المرحلة الإعدادية.',
    status: 'available',
    badgeText: 'المنهج كامل',
    access: 'free',
    unitsCount: 2,
    lessonsCount: 9,
    quizCount: 72,
    packId: 'prep3-term1-ict',
  },
  {
    id: 'prep3-term1-math',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'math',
    subjectName: 'الرياضيات',
    title: 'الرياضيات — ٣ إعدادي (الترم الأول ٢٠٢٦/٢٠٢٧م)',
    description:
      'منهج الرياضيات ٢٠٢٦/٢٠٢٧م الكامل للصف الثالث الإعدادي: الوحدات الأربع (الأعداد والعمليات، الجبر، الهندسة، والإحصاء) مع التقييم النهائي في ١٥ درسًا بمحاكيات تفاعلية ورسوم SVG نظيفة تعمل دون إنترنت.',
    status: 'available',
    badgeText: 'المنهج كامل',
    access: 'free',
    unitsCount: 4,
    lessonsCount: 15,
    quizCount: 114,
    packId: 'prep3-term1-math',
  },
  {
    id: 'prep3-term1-social',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'social',
    subjectName: 'الدراسات الاجتماعية',
    title: 'الدراسات الاجتماعية — مصر وقارات العالم الجديد (الترم الأول)',
    description:
      'منهج الدراسات الاجتماعية الكامل للصف الثالث الإعدادي (الترم الأول): الوحدات الأربع (قارات العالم الجديد، محمد علي وخلفاؤه، النُّظُم البيئية والتغير المناخي، والحركة الوطنية والاحتلال البريطاني) مع المراجعة العامة الشاملة في ١١ درسًا تعمل بدون إنترنت.',
    status: 'available',
    badgeText: 'المنهج كامل',
    access: 'free',
    unitsCount: 4,
    lessonsCount: 11,
    quizCount: 120,
    packId: 'prep3-term1-social',
  },
  {
    id: 'prep3-term1-arabic',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'arabic',
    subjectName: 'اللغة العربية',
    title: 'اللغة العربية — ٣ إعدادي (الترم الأول ٢٠٢٦/٢٠٢٧م)',
    description:
      'منهج اللغة العربية ٢٠٢٦/٢٠٢٧م الكامل للصف الثالث الإعدادي: الوحدات الثلاث (قيم تحمي شبابنا، نحو تفكير سليم، وأنا والمستقبل) في ١٢ درسًا تفاعليًا مع ٩٠ سؤال اختبار وتصحيح إملائي وصرفي دقيق يعمل بدون إنترنت.',
    status: 'available',
    badgeText: 'المنهج كامل',
    access: 'free',
    unitsCount: 3,
    lessonsCount: 12,
    quizCount: 90,
    packId: 'prep3-term1-arabic',
  },
  {
    id: 'prep3-term1-english',
    gradeId: 'prep-3',
    gradeLabel: 'الصف الثالث الإعدادي',
    termId: 'term-1',
    termLabel: 'الفصل الدراسي الأول',
    subjectId: 'english',
    subjectName: 'اللغة الإنجليزية',
    title: 'اللغة الإنجليزية — ٣ إعدادي (الترم الأول ٢٠٢٦/٢٠٢٧م)',
    description:
      'منهج اللغة الإنجليزية ٢٠٢٦/٢٠٢٧م الكامل للصف الثالث الإعدادي: التمهيد Start Smart والوحدات الست والمراجعتين وفصول قصة حديقة المدرسة الستة في ٣٩ درسًا تفاعليًا مع ١٨٠ سؤال اختبار وتغطية ١٠٠٪ للقاموس الرسمي (١٢٥ مفردة) دون إنترنت.',
    status: 'available',
    badgeText: 'المنهج كامل',
    access: 'free',
    unitsCount: 6,
    lessonsCount: 39,
    quizCount: 180,
    packId: 'prep3-term1-english',
  },
];

export function getCourseCatalog(): CourseManifest[] {
  return COURSE_CATALOG;
}

export function getAllCourseManifests(): CourseManifest[] {
  return COURSE_CATALOG;
}

export function getCourseManifest(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
  catalog: CourseManifest[] = COURSE_CATALOG,
): CourseManifest {
  return (
    catalog.find(
      (c) => c.id === courseId || c.packId === courseId,
    ) ??
    catalog[0] ??
    COURSE_CATALOG[0]
  );
}

export function getCoursesByFilter(
  gradeId?: CourseGradeId,
  termId?: CourseTermId,
): CourseManifest[] {
  return COURSE_CATALOG.filter((course) => {
    if (gradeId && course.gradeId !== gradeId) return false;
    if (termId && course.termId !== termId) return false;
    return true;
  });
}

export function getStoredActiveCourseId(
  catalog: CourseManifest[] = COURSE_CATALOG,
): string {
  if (typeof window === 'undefined') return ACTIVE_PHASE1_COURSE_ID;
  try {
    const raw = window.localStorage?.getItem(ACTIVE_COURSE_STORAGE_KEY);
    if (!raw) return ACTIVE_PHASE1_COURSE_ID;
    const match = catalog.find(
      (c) => c.id === raw && c.status === 'available',
    );
    return match ? match.id : ACTIVE_PHASE1_COURSE_ID;
  } catch {
    return ACTIVE_PHASE1_COURSE_ID;
  }
}

export function setStoredActiveCourseId(
  courseId: string,
  catalog: CourseManifest[] = COURSE_CATALOG,
): string {
  const validCourse = getCourseManifest(courseId, catalog);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage?.setItem(ACTIVE_COURSE_STORAGE_KEY, validCourse.id);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }
  return validCourse.id;
}
