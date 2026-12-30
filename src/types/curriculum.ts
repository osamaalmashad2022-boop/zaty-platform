/**
 * Core multi-subject curriculum contracts, Mindsmith 21-tile schema,
 * objective exam & rubric contracts, and backend-compatible event-sourced types for Zaty (ذاتي).
 */

// ---------------------------------------------------------------------------
// 1. Dynamic Multi-Subject Course Topology & Catalog
// ---------------------------------------------------------------------------

export type CourseGradeId = 'prep-1' | 'prep-2' | 'prep-3' | 'sec-1';
export type CourseTermId = 'term-1' | 'term-2';
export type CourseSubjectId =
  | 'science'
  | 'ict'
  | 'math'
  | 'social'
  | 'arabic'
  | 'english';
export type CourseCatalogStatus = 'available' | 'coming_soon';
export type ContentAccess = 'free' | 'premium';
export type ContentStatus = 'ready' | 'draft' | 'awaiting_pack';
export type TextDirection = 'rtl' | 'ltr' | 'auto';
export type LocalExactMode =
  | 'default'
  | 'arabicSpelling'
  | 'arabicHarakat'
  | 'english'
  | 'essayStructure';
export type GradingPolicy =
  | 'semantic'
  | 'strictSpelling'
  | 'strictHarakat'
  | 'englishGrammar'
  | 'essay';

export interface GradeCatalogItem {
  id: CourseGradeId;
  title: string;
  shortTitle: string;
  stage: 'preparatory' | 'secondary';
  order: number;
}

export interface TermCatalogItem {
  id: CourseTermId;
  title: string;
  shortTitle: string;
  order: number;
}

export interface CourseManifest {
  id: string;
  gradeId: CourseGradeId;
  gradeLabel: string;
  termId: CourseTermId;
  termLabel: string;
  subjectId: CourseSubjectId;
  subjectName: string;
  title: string;
  description: string;
  status: CourseCatalogStatus;
  badgeText?: string;
  access: ContentAccess;
  unitsCount: number;
  lessonsCount: number;
  quizCount: number;
  packId?: string;
}

export interface CoursePack {
  id: string;
  courseId: string;
  title: string;
  grade: string;
  term: string;
  units: UnitPack[];
  mediaAssets?: string[];
}

export interface UnitPack {
  id: string;
  number: number;
  title: string;
  description: string;
  textbookPages?: string;
  lessons: LessonPack[];
  examBank: ExamQuestion[];
  mediaAssets?: string[];
}

export interface CourseBundle {
  coursePack: CoursePack;
  flashcards: FlashcardItem[];
  examBank: ExamQuestion[];
}

export interface LessonPack {
  id: string;
  courseId: string;
  unitId: string;
  order: number;
  title: string;
  subtitle?: string;
  durationMin: number;
  contentVersion: number;
  coverImage: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  flashcards: FlashcardItem[];
  nextLessonId?: string;
  prevLessonId?: string;
  mediaAssets?: string[];
}

export type LessonSectionKind =
  | 'intro'
  | 'concept'
  | 'activity'
  | 'assessment'
  | 'reviewMap'
  | 'closing';

export interface LessonSection {
  id: string;
  title: string;
  kind: LessonSectionKind;
  tiles: LessonTile[];
  /**
   * Optional precomputed tracked tile IDs for lightweight course-shell progress calculations
   * when full `tiles` payloads are stripped during SSR.
   */
  trackedTileIds?: string[];
}

// ---------------------------------------------------------------------------
// 2. Mindsmith Interactive Tiles (All 15 Phase 1 Tiles)
// ---------------------------------------------------------------------------

export interface HeroBannerTileData {
  title: string;
  subtitle?: string;
  badge?: string;
  durationMin?: number;
  image?: string;
  accentColor?: string;
  body?: string;
  dir?: TextDirection;
}

export interface RichTextTileData {
  heading?: string;
  body: string;
  variant?: 'default' | 'callout' | 'quote' | 'warning' | 'tip' | 'poetry';
  dir?: TextDirection;
}

export interface MindMapBranchItem {
  id: string;
  title: string;
  badge?: string;
  tone?: 'emerald' | 'coral' | 'teal' | 'amber';
  summary: string;
  points: string[];
  formulas?: string[];
}

export interface ImageTileData {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: string;
  zoomable?: boolean;
  kind?: 'diagram' | 'infographic' | 'mindmap';
  branches?: MindMapBranchItem[];
}

export interface MediaPlayerTileData {
  kind: 'audio' | 'video';
  title?: string;
  src: string;
  vttSrc?: string;
  poster?: string;
  transcript: string;
  durationSec: number;
  aspect?: 'landscape' | 'portrait';
  captionLang?: 'ar' | 'en';
  captionLabel?: string;
  dir?: TextDirection;
}

export interface DataTableTileData {
  heading?: string;
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightColumn?: number;
  dir?: TextDirection;
}

export interface AccordionItem {
  id: string;
  title: string;
  body: string;
}

export interface AccordionTileData {
  heading?: string;
  openMode: 'single' | 'multiple';
  items: AccordionItem[];
  dir?: TextDirection;
}

export interface TabTileItem {
  id: string;
  label: string;
  tone?: 'emerald' | 'coral' | 'neutral';
  body: string;
  bullets?: string[];
}

export interface TabsTileData {
  heading?: string;
  tabs: TabTileItem[];
  dir?: TextDirection;
}

export interface StaircaseItem {
  id: string;
  rank: number;
  symbol: string;
  nameAr: string;
  groupLabel: string;
  note?: string;
  isReference?: boolean;
}

export interface StaircaseListTileData {
  heading?: string;
  description?: string;
  highlightId?: string;
  items: StaircaseItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  detail?: string;
}

export interface ChecklistTileData {
  heading?: string;
  intro?: string;
  items: ChecklistItem[];
  dir?: TextDirection;
}

export interface TileFlashcardItem {
  id: string;
  front: string;
  back: string;
  example?: string;
}

export interface FlashcardsTileData {
  heading?: string;
  cards: TileFlashcardItem[];
  dir?: TextDirection;
}

export interface SortingBucket {
  id: string;
  label: string;
  description?: string;
}

export interface SortingItem {
  id: string;
  text: string;
  bucketId: string;
}

export interface SortingBucketsTileData {
  prompt: string;
  buckets: SortingBucket[];
  items: SortingItem[];
  feedback: {
    correct: string;
    incorrect: string;
  };
  dir?: TextDirection;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingPairsTileData {
  prompt: string;
  pairs: MatchingPair[];
  feedback: {
    correct: string;
    incorrect: string;
  };
  dir?: TextDirection;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface McqQuestionTileData {
  question: string;
  options: QuizOption[];
  multiple?: boolean;
  explanation: string;
  sourceTag?: string;
  randomizeOptions?: boolean;
  dir?: TextDirection;
}

export interface ShortAnswerTileData {
  prompt: string;
  placeholder?: string;
  hint?: string;
  quickChips?: string[];
  ungraded?: boolean;
  reflectionKey?: string;
  questionId?: string;
  modelAnswer?: string;
  localKeywords?: string[];
  localRequiredKeywords?: string[];
  localForbiddenKeywords?: string[];
  localFormulaTokens?: string[];
  localRequiredFormulaTokens?: string[];
  dir?: TextDirection;
  localExactMode?: LocalExactMode;
  minWordCount?: number;
  preserveOrder?: boolean;
}

export interface ReflectionRecallTileData {
  heading: string;
  prompt: string;
  reflectionKey: string;
  emptyFallbackText: string;
  closingPrompt?: string;
}

export interface CodeViewTileData {
  title?: string;
  code: string;
  /** Optional Python setup lines prepended before execution */
  hiddenPrefix?: string;
  /** Optional pre-seeded virtual files for Skulpt VFS open() examples */
  files?: Record<string, string>;
  caption?: string;
  highlightLines?: number[];
  runnable?: boolean;
}

export interface WorkedExampleStep {
  id: string;
  label: string;          // e.g. 'الخطوة ١: طبّق قانون قوة القوة'
  formula?: string;       // KaTeX-ready string e.g. '$(2^3)^4 = 2^{3 \\times 4} = 2^{12}$'
  justification: string;  // Arabic reasoning supporting the step
}

export interface WorkedExampleTileData {
  title?: string;
  problem: string;        // FormulaText-enabled statement
  given?: string[];
  steps: [WorkedExampleStep, ...WorkedExampleStep[]];
  finalAnswer: string;
  checkNote?: string;
  dir?: TextDirection;
  formulaMode?: 'math' | 'prose';
}

export type FlowchartShape = 'oval' | 'parallelogram' | 'rectangle' | 'diamond';

export interface OrderFlowItem {
  id: string;
  label: string;
  shape?: FlowchartShape;
}

export interface OrderFlowBuilderTileData {
  mode: 'steps' | 'flowchart';
  prompt: string;
  items: OrderFlowItem[];
  correctOrder: string[];
  feedback: {
    correct: string;
    incorrect: string;
  };
  dir?: TextDirection;
}

export interface CodeLabTileData {
  mode: 'fillLine' | 'scaffolded' | 'freeRun';
  title?: string;
  prompt: string;
  starterCode: string;
  hiddenPrefix?: string;
  /** Optional pre-seeded virtual files for Skulpt VFS open() exercises */
  files?: Record<string, string>;
  solutionCode: string;
  checks: CodeLabCheck[];
  hint: string;
  /** Progressive multi-level hints (Level 1 strategic -> Level 2 conceptual -> Level 3 procedural) */
  hints?: string[];
  /** Tappable code/line tokens above the editor for mobile-friendly entry */
  quickChips?: string[];
}

export interface PredictOutputOption {
  id: string;
  text: string;
  /** Optional structured expected stdout used for exact contract comparison on prose options */
  expectedOutput?: string;
  isCorrect: boolean;
  feedback: string;
}

export interface PredictOutputTileData {
  title?: string;
  prompt: string;
  code?: string;
  /** Optional Python setup lines prepended before execution */
  hiddenPrefix?: string;
  /** Optional pre-seeded virtual files for Skulpt VFS open() predictions */
  files?: Record<string, string>;
  scenario?: string;
  stdin?: string[];
  runnable?: boolean;
  expectedOutput?: string;
  options: PredictOutputOption[];
  explanation: string;
}

export interface SpotBugStepItem {
  id: string;
  text: string;
  wrongFeedback?: string;
}

interface SpotBugBaseTileData {
  title?: string;
  prompt: string;
  fixedLine: string;
  fixExplanation: string;
  cleanLineFeedback?: string;
  dir?: TextDirection;
}

export interface SpotBugCodeTileData extends SpotBugBaseTileData {
  mode: 'code';
  code: string;
  codeLines?: string[];
  lineFeedback?: Record<number, string>;
  bugLine: number;
}

export interface SpotBugStepsTileData extends SpotBugBaseTileData {
  mode: 'steps';
  items: SpotBugStepItem[];
  bugItemId: string;
}

export type SpotBugTileData = SpotBugCodeTileData | SpotBugStepsTileData;

export interface InteractiveLinearModelData {
  mode: 'linearModel';
  title?: string;
  prompt: string;
  xLabel?: string;
  yLabel?: string;
  wLabel?: string;
  bLabel?: string;
  initialX?: number;
  initialW?: number;
  initialB?: number;
  minX?: number;
  maxX?: number;
  stepX?: number;
  minW?: number;
  maxW?: number;
  stepW?: number;
  minB?: number;
  maxB?: number;
  stepB?: number;
  maxY?: number;
  unitSuffix?: string;
  targetChallenge?: {
    prompt: string;
    targetY: number;
    expectedW?: number;
    expectedB?: number;
    tolerance?: number;
    lockX?: number;
    successFeedback: string;
  };
}

export type TrapDetectorScene = 'gamePopup' | 'aiChat' | 'newsPost' | 'privacyAlert';

export interface TrapDetectorItem {
  id: string;
  label: string;
  detail?: string;
  isTrap: boolean;
  clueAr: string;
  trapTag?: string;
}

export interface InteractiveTrapDetectorData {
  mode: 'trapDetector';
  scene?: TrapDetectorScene;
  title?: string;
  prompt: string;
  cardTitle: string;
  cardSubtitle?: string;
  cardBody?: string;
  items: TrapDetectorItem[];
  completionNote?: string;
}

export interface GansArenaRound {
  id: string;
  roundNumber: number;
  generatorOutput: string;
  visualHint?: string;
  realismScore: number;
  fooledDiscriminator: boolean;
  flawCue?: string;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface InteractiveGansArenaData {
  mode: 'gansArena';
  title?: string;
  prompt: string;
  generatorLabel?: string;
  discriminatorLabel?: string;
  rounds: [GansArenaRound, ...GansArenaRound[]];
  completionNote?: string;
}

export interface InteractiveQuadraticExplorerData {
  mode: 'quadraticExplorer';
  title?: string;
  prompt: string;
  initialA?: number;
  initialH?: number;
  initialK?: number;
  minA?: number;
  maxA?: number;
  stepA?: number;
  minH?: number;
  maxH?: number;
  stepH?: number;
  minK?: number;
  maxK?: number;
  stepK?: number;
  targetChallenge?: {
    prompt: string;
    expectedA?: number;
    expectedH?: number;
    expectedK?: number;
    tolerance?: number;
    successFeedback: string;
  };
}

export interface InteractiveTrigTriangleData {
  mode: 'trigRightTriangle';
  title?: string;
  prompt: string;
  initialAngleDeg: number;
  initialAdjacent: number;
  showSpecialPresets?: boolean;
  targetChallenge?: {
    prompt: string;
    expectedAngleDeg?: number;
    expectedSin?: number;
    expectedTan?: number;
    tolerance?: number;
    successFeedback: string;
  };
}

export interface InteractiveLineSlopeData {
  mode: 'lineSlopeExplorer';
  title?: string;
  prompt: string;
  initialM1: number;
  initialC1: number;
  initialM2: number;
  initialC2: number;
  minM?: number;
  maxM?: number;
  stepM?: number;
  minC?: number;
  maxC?: number;
  stepC?: number;
  targetChallenge?: {
    prompt: string;
    relation?: 'parallel' | 'perpendicular';
    expectedM2?: number;
    expectedC2?: number;
    tolerance?: number;
    successFeedback: string;
  };
}

export interface DispersionDiscreteEntry {
  value: number;
  freq: number;
}

export interface DispersionGroupedEntry {
  lower: number;
  upper: number;
  freq: number;
}

export type DispersionDatasetMode = 'raw' | 'discrete' | 'grouped';

export interface InteractiveDispersionLabData {
  mode: 'dispersionLab';
  title?: string;
  prompt: string;
  datasetMode: DispersionDatasetMode;
  initialRaw?: number[];
  initialDiscrete?: DispersionDiscreteEntry[];
  initialGrouped?: DispersionGroupedEntry[];
  unitLabel?: string;
  targetChallenge?: {
    prompt: string;
    expectedMean?: number;
    expectedStdDev?: number;
    tolerance?: number;
    successFeedback: string;
  };
}

export type InteractiveSimTileData =
  | InteractiveLinearModelData
  | InteractiveTrapDetectorData
  | InteractiveGansArenaData
  | InteractiveQuadraticExplorerData
  | InteractiveTrigTriangleData
  | InteractiveLineSlopeData
  | InteractiveDispersionLabData;

interface BaseLessonTile<TType extends string, TData> {
  id: string;
  type: TType;
  data: TData;
  trackProgress?: boolean;
}

export type HeroBannerTile = BaseLessonTile<'heroBanner', HeroBannerTileData>;
export type RichTextTile = BaseLessonTile<'richText', RichTextTileData>;
export type ImageTile = BaseLessonTile<'imageTile', ImageTileData>;
export type MediaPlayerTile = BaseLessonTile<'mediaPlayer', MediaPlayerTileData>;
export type DataTableTile = BaseLessonTile<'dataTable', DataTableTileData>;
export type AccordionTile = BaseLessonTile<'accordion', AccordionTileData>;
export type TabsTile = BaseLessonTile<'tabs', TabsTileData>;
export type StaircaseListTile = BaseLessonTile<'staircaseList', StaircaseListTileData>;
export type ChecklistTile = BaseLessonTile<'checklist', ChecklistTileData>;
export type FlashcardsTile = BaseLessonTile<'flashcards', FlashcardsTileData>;
export type SortingBucketsTile = BaseLessonTile<'sortingBuckets', SortingBucketsTileData>;
export type MatchingPairsTile = BaseLessonTile<'matchingPairs', MatchingPairsTileData>;
export type McqQuestionTile = BaseLessonTile<'mcqQuestion', McqQuestionTileData>;
export type ShortAnswerTile = BaseLessonTile<'shortAnswer', ShortAnswerTileData>;
export type ReflectionRecallTile = BaseLessonTile<'reflectionRecall', ReflectionRecallTileData>;
export type CodeViewTile = Omit<
  BaseLessonTile<'codeView', CodeViewTileData>,
  'trackProgress'
> & {
  trackProgress?: never;
};
export type WorkedExampleTile = Omit<
  BaseLessonTile<'workedExample', WorkedExampleTileData>,
  'trackProgress'
> & {
  trackProgress?: never;
};
export type OrderFlowBuilderTile = BaseLessonTile<'orderFlowBuilder', OrderFlowBuilderTileData>;
export type CodeLabTile = BaseLessonTile<'codeLab', CodeLabTileData>;
export type PredictOutputTile = BaseLessonTile<'predictOutput', PredictOutputTileData>;
export type SpotBugTile = BaseLessonTile<'spotBug', SpotBugTileData>;
export type InteractiveSimTile = BaseLessonTile<'interactiveSim', InteractiveSimTileData>;

export type LessonTile =
  | HeroBannerTile
  | RichTextTile
  | ImageTile
  | MediaPlayerTile
  | DataTableTile
  | AccordionTile
  | TabsTile
  | StaircaseListTile
  | ChecklistTile
  | FlashcardsTile
  | SortingBucketsTile
  | MatchingPairsTile
  | McqQuestionTile
  | ShortAnswerTile
  | ReflectionRecallTile
  | CodeViewTile
  | WorkedExampleTile
  | OrderFlowBuilderTile
  | CodeLabTile
  | PredictOutputTile
  | SpotBugTile
  | InteractiveSimTile;

export type LessonTileType = LessonTile['type'];

// ---------------------------------------------------------------------------
// 3. Flashcards, Objective Unit Exam & Server Grading Rubric Contract
// ---------------------------------------------------------------------------

export interface FlashcardItem {
  id: string;
  courseId: string;
  unitId: string;
  lessonId: string;
  sectionId?: string;
  termAr: string;
  termEn: string;
  definition: string;
  example?: string;
}

export interface McqExamQuestion {
  id: string;
  kind: 'mcq';
  lessonId: string;
  sectionId: string;
  question: string;
  options: QuizOption[];
  multiple?: boolean;
  explanation: string;
  sourceTag?: string;
  dir?: TextDirection;
}

export interface MatchingExamQuestion {
  id: string;
  kind: 'matching';
  lessonId: string;
  sectionId: string;
  prompt: string;
  pairs: MatchingPair[];
  explanation: string;
  sourceTag?: string;
  dir?: TextDirection;
}

export interface SortingExamQuestion {
  id: string;
  kind: 'sorting';
  lessonId: string;
  sectionId: string;
  prompt: string;
  buckets: SortingBucket[];
  items: SortingItem[];
  explanation: string;
  sourceTag?: string;
  dir?: TextDirection;
}

export type ExamQuestion =
  | McqExamQuestion
  | MatchingExamQuestion
  | SortingExamQuestion;

export interface QuestionRubric {
  questionId: string;
  courseId: string;
  lessonId: string;
  sectionId: string;
  prompt: string;
  modelAnswer: string;
  requiredConcepts: string[];
  forbiddenConcepts?: string[];
  acceptedFormulas?: string[];
  commonMisconceptions?: string[];
  gradeLevel: 'prep3';
  gradingPolicy?: GradingPolicy;
  preserveOrder?: boolean;
}

// ---------------------------------------------------------------------------
// 4. CoursePack Progress Summary (Phase 1 Mindsmith UI — No XP/Streaks/Locks)
// ---------------------------------------------------------------------------

export interface SectionProgressSummary {
  sectionId: string;
  visited: boolean;
  completedTrackedTiles: number;
  totalTrackedTiles: number;
  percent: number;
}

export interface LessonProgressSummary {
  lessonId: string;
  percent: number;
  visitedSections: number;
  totalSections: number;
  completedTrackedTiles: number;
  totalTrackedTiles: number;
  isCompleted: boolean;
  sections: Record<string, SectionProgressSummary>;
}

export interface LastVisitedPointer {
  courseId: string;
  lessonId: string;
  sectionId: string;
  updatedAt?: number;
}

export interface CourseProgressSummary {
  courseId: string;
  overallPercent: number;
  lessons: Record<string, LessonProgressSummary>;
  lastVisited: LastVisitedPointer | null;
  flashcardStates: Record<string, FlashcardReviewState>;
  weakSpots: FrictionSummary[];
}

// ---------------------------------------------------------------------------
// 5. Preserved Backend & Event-Sourced Compatibility Types
// ---------------------------------------------------------------------------

export type LegacyBlockType =
  | 'heroHook'
  | 'listBlock'
  | 'imageBlock'
  | 'processStepper'
  | 'tableBlock'
  | 'accordionBlock'
  | 'flipCards'
  | 'comparisonTabs'
  | 'calloutWarning'
  | 'quizQuestion';

export type BlockType = LessonTileType | LegacyBlockType;

export type LearningEventType =
  | 'card_viewed'
  | 'lesson_completed'
  | 'quiz_submitted'
  | 'flashcard_reviewed'
  | 'activity_attempt'
  | 'station_unlocked';

export interface CardViewedPayload {
  cardId: string;
  cardIndex: number;
  totalCards: number;
}

export interface LessonCompletedPayload {
  durationSec?: number;
  xpAwarded?: number;
}

export interface QuizSubmittedPayload {
  mode: 'station' | 'exam';
  stationId?: string;
  score: number;
  total: number;
  percentage: number;
  wrongQuestionIds: string[];
  wrongMicroLessonIds: string[];
  stationBreakdown?: Record<string, { correct: number; total: number }>;
}

export interface FlashcardReviewedPayload {
  cardId: string;
  stationId?: string;
  result: 'known' | 'review_again';
}

export interface ActivityAttemptPayload {
  blockId: string;
  blockType: BlockType | 'quiz';
  isCorrect: boolean;
  attemptNumber: number;
  errorKind?: string;
}

export interface StationUnlockedPayload {
  stationId: string;
  reason: 'early_challenge';
}

export interface LearningEvent {
  id?: number;
  eventId: string;
  courseId?: string;
  type: LearningEventType;
  lessonId: string;
  stationId?: string;
  payloadJson: string;
  cairoDate: string;
  createdAt: number;
}

export interface FrictionEvent {
  id?: number;
  eventId: string;
  courseId?: string;
  lessonId: string;
  stationId?: string;
  blockId: string;
  blockType: BlockType | 'quiz';
  attemptCount: number;
  isCorrect: boolean;
  errorKind?: string;
  cairoDate: string;
  createdAt: number;
}

export type BadgeId =
  | 'first_lesson'
  | 'first_station'
  | 'perfect_quiz'
  | 'streak_3'
  | 'unit_1_hero'
  | 'term_1_complete';

export interface BadgeStatus {
  id: BadgeId;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt: number | null;
}

export interface StationProgressSummary {
  stationId: string;
  completedLessons: number;
  totalLessons: number;
  completedLessonIds: string[];
  bestQuizScore: number | null;
  lastQuizScore: number | null;
  earlyChallengeUnlocked: boolean;
}

export interface QuizAttemptSummary {
  eventId: string;
  mode: 'station' | 'exam';
  stationId?: string;
  score: number;
  total: number;
  percentage: number;
  wrongMicroLessonIds: string[];
  stationBreakdown?: Record<string, { correct: number; total: number }>;
  createdAt: number;
}

export interface FlashcardReviewState {
  cardId: string;
  status: 'known' | 'review_again';
  reviewCount: number;
  lastReviewedAt: number;
}

export interface FrictionSummary {
  lessonId: string;
  stationId?: string;
  blockId: string;
  blockType: BlockType | 'quiz';
  wrongAttempts: number;
  totalAttempts: number;
  lastErrorKind?: string;
}

export interface LearnerStats {
  xp: number;
  streakDays: number;
  longestStreakDays: number;
  lastActiveCairoDate: string | null;
  todayLessonsCount: number;
  completedLessonIds: string[];
  totalCompletedLessons: number;
  viewedCardsByLesson: Record<string, string[]>;
  lastLessonId: string | null;
  lastCardIndexByLesson: Record<string, number>;
  badges: BadgeStatus[];
  stationProgress: Record<string, StationProgressSummary>;
  quizHistory: QuizAttemptSummary[];
  flashcardStates: Record<string, FlashcardReviewState>;
  weakSpots: FrictionSummary[];
}

export interface CodeLabCheck {
  id: string;
  label?: string;
  stdin?: string[];
  expectedOutputRegex?: string;
  fullStdout?: boolean;
  contains?: string | string[];
}

export interface CachedLessonRecord {
  lessonId: string;
  courseId: string;
  contentVersion: number;
  pack: LessonPack;
  cachedAt: number;
}
