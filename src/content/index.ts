import type {
  CoursePack,
  ExamQuestion,
  FlashcardItem,
  LessonPack,
  UnitPack,
} from '@/types/curriculum';
import { ACTIVE_PHASE1_COURSE_ID } from './catalog';
import { ALL_UNIT1_FLASHCARDS } from './prep3-term1-science/flashcards';
import { SCIENCE_LESSON_1 } from './prep3-term1-science/lesson1';
import { SCIENCE_LESSON_2 } from './prep3-term1-science/lesson2';
import { SCIENCE_LESSON_3 } from './prep3-term1-science/lesson3';
import {
  SCIENCE_PREP3_TERM1_PACK,
  UNIT1_SCIENCE_PACK,
} from './prep3-term1-science/unit1';
import { UNIT1_EXAM_BANK } from './prep3-term1-science/examBank';
import { ALL_UNIT2_FLASHCARDS } from './prep3-term1-science/unit2/u2-flashcards';
import { SCIENCE_U2_LESSON_1 } from './prep3-term1-science/unit2/u2-lesson1';
import { SCIENCE_U2_LESSON_2 } from './prep3-term1-science/unit2/u2-lesson2';
import { SCIENCE_U2_LESSON_3 } from './prep3-term1-science/unit2/u2-lesson3';
import { UNIT2_EXAM_BANK } from './prep3-term1-science/unit2/u2-examBank';
import { UNIT2_SCIENCE_PACK } from './prep3-term1-science/unit2/unit2';
import { ALL_UNIT3_FLASHCARDS } from './prep3-term1-science/unit3/u3-flashcards';
import { SCIENCE_U3_LESSON_1 } from './prep3-term1-science/unit3/u3-lesson1';
import { SCIENCE_U3_LESSON_2 } from './prep3-term1-science/unit3/u3-lesson2';
import { UNIT3_EXAM_BANK } from './prep3-term1-science/unit3/u3-examBank';
import { UNIT3_SCIENCE_PACK } from './prep3-term1-science/unit3/unit3';
import { ALL_UNIT4_FLASHCARDS } from './prep3-term1-science/unit4/u4-flashcards';
import { SCIENCE_U4_LESSON_1 } from './prep3-term1-science/unit4/u4-lesson1';
import { SCIENCE_U4_LESSON_2 } from './prep3-term1-science/unit4/u4-lesson2';
import { UNIT4_EXAM_BANK } from './prep3-term1-science/unit4/u4-examBank';
import { UNIT4_SCIENCE_PACK } from './prep3-term1-science/unit4/unit4';
import {
  ALL_ICT_U1_FLASHCARDS,
  ICT_U1_L1_FLASHCARDS,
  ICT_U1_L2_FLASHCARDS,
  ICT_U1_L3_FLASHCARDS,
  ICT_U1_L4_FLASHCARDS,
  ICT_U1_L5_FLASHCARDS,
} from './prep3-term1-ict/flashcards';
import { UNIT1_ICT_EXAM_BANK } from './prep3-term1-ict/examBank';
import { ICT_L1_RUBRIC_ACTIVITY, ICT_LESSON_1 } from './prep3-term1-ict/lesson1';
import { ICT_L2_RUBRIC_ACTIVITY, ICT_LESSON_2 } from './prep3-term1-ict/lesson2';
import { ICT_L3_RUBRIC_ACTIVITY, ICT_LESSON_3 } from './prep3-term1-ict/lesson3';
import { ICT_L4_RUBRIC_ACTIVITY, ICT_LESSON_4 } from './prep3-term1-ict/lesson4';
import { ICT_L5_RUBRIC_ACTIVITY, ICT_LESSON_5 } from './prep3-term1-ict/lesson5';
import {
  ICT_PREP3_TERM1_PACK,
  UNIT1_ICT_PACK,
} from './prep3-term1-ict/unit1';
import {
  ALL_ICT_U2_FLASHCARDS,
  ICT_U2_L1_FLASHCARDS,
  ICT_U2_L2_FLASHCARDS,
  ICT_U2_L3_FLASHCARDS,
  ICT_U2_L4_FLASHCARDS,
} from './prep3-term1-ict/unit2/u2-flashcards';
import { UNIT2_ICT_EXAM_BANK } from './prep3-term1-ict/unit2/u2-examBank';
import {
  ICT_U2_L1_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_1,
} from './prep3-term1-ict/unit2/u2-lesson1';
import {
  ICT_U2_L2_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_2,
} from './prep3-term1-ict/unit2/u2-lesson2';
import {
  ICT_U2_L3_RUBRIC_ACTIVITY,
  ICT_U2_LESSON_3,
} from './prep3-term1-ict/unit2/u2-lesson3';
import {
  ICT_U2_L4_RUBRIC_ACTIVITY,
  ICT_U2_L4_RUBRIC_TRAINING,
  ICT_U2_LESSON_4,
} from './prep3-term1-ict/unit2/u2-lesson4';
import { UNIT2_ICT_PACK } from './prep3-term1-ict/unit2/unit2';
import {
  ALL_SOCIAL_U1_FLASHCARDS,
  SOC_U1_L1_FLASHCARDS,
  SOC_U1_L2_FLASHCARDS,
  SOC_U1_L3_FLASHCARDS,
} from './prep3-term1-social/u1-flashcards';
import { UNIT1_SOCIAL_EXAM_BANK } from './prep3-term1-social/u1-examBank';
import {
  SOCIAL_U1_LESSON_1,
  SOC_U1_L1_RUBRIC_GREEN_BLUE,
  SOC_U1_L1_RUBRIC_PANAMA_COASTS,
} from './prep3-term1-social/u1-lesson1';
import {
  SOCIAL_U1_LESSON_2,
  SOC_U1_L2_RUBRIC_EGYPT,
  SOC_U1_L2_RUBRIC_MACHU,
} from './prep3-term1-social/u1-lesson2';
import {
  SOCIAL_U1_LESSON_3,
  SOC_U1_L3_RUBRIC_MABO_RIGHTS,
  SOC_U1_L3_RUBRIC_MUSLIM_DOUBLE_EDGE,
} from './prep3-term1-social/u1-lesson3';
import {
  SOCIAL_PREP3_TERM1_PACK,
  UNIT1_SOCIAL_PACK,
} from './prep3-term1-social/unit1';
import {
  ALL_SOCIAL_U2_FLASHCARDS,
  SOC_U2_L1_FLASHCARDS,
  SOC_U2_L2_FLASHCARDS,
  SOC_U2_L3_FLASHCARDS,
} from './prep3-term1-social/u2-flashcards';
import { UNIT2_SOCIAL_EXAM_BANK } from './prep3-term1-social/u2-examBank';
import {
  SOCIAL_U2_LESSON_1,
  SOC_U2_L1_RUBRIC_FRASER_1804,
  SOC_U2_L1_RUBRIC_POPULAR,
} from './prep3-term1-social/u2-lesson1';
import {
  SOCIAL_U2_LESSON_2,
  SOC_U2_L2_RUBRIC_LONDON,
  SOC_U2_L2_RUBRIC_MONOPOLY,
} from './prep3-term1-social/u2-lesson2';
import {
  SOCIAL_U2_LESSON_3,
  SOC_U2_L3_RUBRIC_DEBT,
  SOC_U2_L3_RUBRIC_SUEZ,
} from './prep3-term1-social/u2-lesson3';
import { UNIT2_SOCIAL_PACK } from './prep3-term1-social/unit2';
import {
  ALL_SOCIAL_U3_FLASHCARDS,
  SOC_U3_L1_FLASHCARDS,
  SOC_U3_L2_FLASHCARDS,
  SOC_U3_L3_FLASHCARDS,
} from './prep3-term1-social/u3-flashcards';
import { UNIT3_SOCIAL_EXAM_BANK } from './prep3-term1-social/u3-examBank';
import {
  SOCIAL_U3_LESSON_1,
  SOC_U3_L1_RUBRIC_FORESTS,
  SOC_U3_L1_RUBRIC_GRASSLANDS,
} from './prep3-term1-social/u3-lesson1';
import {
  SOCIAL_U3_LESSON_2,
  SOC_U3_L2_RUBRIC_FRESHWATER,
  SOC_U3_L2_RUBRIC_MARINE,
} from './prep3-term1-social/u3-lesson2';
import {
  SOCIAL_U3_LESSON_3,
  SOC_U3_L3_RUBRIC_CAUSES_IMPACTS,
  SOC_U3_L3_RUBRIC_INDIVIDUAL_ZERO,
} from './prep3-term1-social/u3-lesson3';
import { UNIT3_SOCIAL_PACK } from './prep3-term1-social/unit3';
import {
  ALL_SOCIAL_U4_FLASHCARDS,
  SOC_U4_L1_FLASHCARDS,
  SOC_U4_L2_FLASHCARDS,
} from './prep3-term1-social/u4-flashcards';
import { UNIT4_SOCIAL_EXAM_BANK } from './prep3-term1-social/u4-examBank';
import {
  SOCIAL_U4_LESSON_1,
  SOC_U4_L1_RUBRIC_CAUSES,
  SOC_U4_L1_RUBRIC_OCCUPATION,
} from './prep3-term1-social/u4-lesson1';
import {
  SOCIAL_U4_LESSON_2,
  SOC_U4_L2_RUBRIC_FARID,
  SOC_U4_L2_RUBRIC_KAMIL,
} from './prep3-term1-social/u4-lesson2';
import { UNIT4_SOCIAL_PACK } from './prep3-term1-social/unit4';
import {
  ALL_MATH_U1_FLASHCARDS,
  MATH_U1_L1_FLASHCARDS,
  MATH_U1_L2_FLASHCARDS,
} from './prep3-term1-math/u1-flashcards';
import { UNIT1_MATH_EXAM_BANK } from './prep3-term1-math/u1-examBank';
import {
  MATH_U1_L1_RUBRIC_COMPARE,
  MATH_U1_L1_RUBRIC_SIMPLIFY,
  MATH_U1_LESSON_1,
} from './prep3-term1-math/u1-lesson1';
import {
  MATH_U1_L2_RUBRIC_FLOWERBED,
  MATH_U1_L2_RUBRIC_POLYGONS,
  MATH_U1_LESSON_2,
} from './prep3-term1-math/u1-lesson2';
import {
  MATH_PREP3_TERM1_PACK,
  UNIT1_MATH_PACK,
} from './prep3-term1-math/unit1';
import {
  ALL_MATH_U2_FLASHCARDS,
  MATH_U2_L1_FLASHCARDS,
  MATH_U2_L2_FLASHCARDS,
  MATH_U2_L3_FLASHCARDS,
  MATH_U2_L4_FLASHCARDS,
  MATH_U2_L5_FLASHCARDS,
} from './prep3-term1-math/u2-flashcards';
import { UNIT2_MATH_EXAM_BANK } from './prep3-term1-math/u2-examBank';
import {
  MATH_U2_L1_RUBRIC_Q12,
  MATH_U2_L1_RUBRIC_Q13,
  MATH_U2_LESSON_1,
} from './prep3-term1-math/u2-lesson1';
import {
  MATH_U2_L2_RUBRIC_Q12,
  MATH_U2_L2_RUBRIC_Q13,
  MATH_U2_LESSON_2,
} from './prep3-term1-math/u2-lesson2';
import {
  MATH_U2_L3_RUBRIC_Q15,
  MATH_U2_L3_RUBRIC_Q17,
  MATH_U2_LESSON_3,
} from './prep3-term1-math/u2-lesson3';
import {
  MATH_U2_L4_RUBRIC_Q10,
  MATH_U2_L4_RUBRIC_Q11,
  MATH_U2_LESSON_4,
} from './prep3-term1-math/u2-lesson4';
import {
  MATH_U2_L5_RUBRIC_Q15,
  MATH_U2_L5_RUBRIC_Q16,
  MATH_U2_LESSON_5,
} from './prep3-term1-math/u2-lesson5';
import { UNIT2_MATH_PACK } from './prep3-term1-math/unit2';
import {
  MATH_U3A_FLASHCARDS,
  MATH_U3_L1_FLASHCARDS,
  MATH_U3_L2_FLASHCARDS,
  MATH_U3_L3_FLASHCARDS,
  MATH_U3_L4_FLASHCARDS,
  MATH_U3_L5_FLASHCARDS,
  MATH_U3_L6_FLASHCARDS,
  MATH_U3_L7_FLASHCARDS,
} from './prep3-term1-math/u3-flashcards';
import { UNIT3_MATH_EXAM_BANK } from './prep3-term1-math/u3-examBank';
import {
  MATH_U3_L1_RUBRIC_Q10,
  MATH_U3_L1_RUBRIC_Q12,
  MATH_U3_LESSON_1,
} from './prep3-term1-math/u3-lesson1';
import {
  MATH_U3_L2_RUBRIC_Q11,
  MATH_U3_L2_RUBRIC_Q15,
  MATH_U3_LESSON_2,
} from './prep3-term1-math/u3-lesson2';
import {
  MATH_U3_L3_RUBRIC_Q12,
  MATH_U3_L3_RUBRIC_Q14,
  MATH_U3_LESSON_3,
} from './prep3-term1-math/u3-lesson3';
import {
  MATH_U3_L4_RUBRIC_Q17,
  MATH_U3_L4_RUBRIC_Q19,
  MATH_U3_LESSON_4,
} from './prep3-term1-math/u3-lesson4';
import {
  MATH_U3_L5_RUBRIC_Q14,
  MATH_U3_L5_RUBRIC_Q17,
  MATH_U3_LESSON_5,
} from './prep3-term1-math/u3-lesson5';
import {
  MATH_U3_L6_RUBRIC_Q21,
  MATH_U3_L6_RUBRIC_Q22,
  MATH_U3_LESSON_6,
} from './prep3-term1-math/u3-lesson6';
import {
  MATH_U3_L7_RUBRIC_Q19,
  MATH_U3_L7_RUBRIC_Q20,
  MATH_U3_LESSON_7,
} from './prep3-term1-math/u3-lesson7';
import { UNIT3_MATH_PACK } from './prep3-term1-math/unit3';
import {
  ALL_MATH_U4_FLASHCARDS,
  MATH_U4_L1_FLASHCARDS,
} from './prep3-term1-math/u4-flashcards';
import { UNIT4_MATH_EXAM_BANK } from './prep3-term1-math/u4-examBank';
import {
  MATH_U4_L1_RUBRIC_Q12,
  MATH_U4_L1_RUBRIC_Q16,
  MATH_U4_LESSON_1,
} from './prep3-term1-math/u4-lesson1';
import { UNIT4_MATH_PACK } from './prep3-term1-math/unit4';
import {
  ALL_ARABIC_FLASHCARDS,
  ALL_ARABIC_RUBRICS,
  ALL_ARABIC_U1_FLASHCARDS,
  ALL_ARABIC_U1_RUBRICS,
  ALL_ARABIC_U2_FLASHCARDS,
  ALL_ARABIC_U2_RUBRICS,
  ALL_ARABIC_U3_FLASHCARDS,
  ALL_ARABIC_U3_RUBRICS,
  ARABIC_PREP3_TERM1_PACK,
  FULL_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_PACK,
  UNIT2_ARABIC_EXAM_BANK,
  UNIT2_ARABIC_PACK,
  UNIT3_ARABIC_EXAM_BANK,
  UNIT3_ARABIC_PACK,
} from './prep3-term1-arabic';
import {
  ALL_ENGLISH_FLASHCARDS,
  ALL_ENGLISH_RUBRICS,
  ALL_ENGLISH_U1_FLASHCARDS,
  ALL_ENGLISH_U1_RUBRICS,
  ALL_ENGLISH_U2_FLASHCARDS,
  ALL_ENGLISH_U2_RUBRICS,
  ALL_ENGLISH_U3_FLASHCARDS,
  ALL_ENGLISH_U3_RUBRICS,
  ALL_ENGLISH_U4_FLASHCARDS,
  ALL_ENGLISH_U4_RUBRICS,
  ALL_ENGLISH_U5_FLASHCARDS,
  ALL_ENGLISH_U5_RUBRICS,
  ALL_ENGLISH_U6_FLASHCARDS,
  ALL_ENGLISH_U6_RUBRICS,
  ENGLISH_PREP3_TERM1_PACK,
  FULL_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_PACK,
  UNIT2_ENGLISH_EXAM_BANK,
  UNIT2_ENGLISH_PACK,
  UNIT3_ENGLISH_EXAM_BANK,
  UNIT3_ENGLISH_PACK,
  UNIT4_ENGLISH_EXAM_BANK,
  UNIT4_ENGLISH_PACK,
  UNIT5_ENGLISH_EXAM_BANK,
  UNIT5_ENGLISH_PACK,
  UNIT6_ENGLISH_EXAM_BANK,
  UNIT6_ENGLISH_PACK,
} from './prep3-term1-english';

export {
  ACTIVE_COURSE_STORAGE_KEY,
  ACTIVE_PHASE1_COURSE_ID,
  CATALOG_GRADES,
  CATALOG_TERMS_META,
  COURSE_CATALOG,
  DEFAULT_COURSE_ID,
  PLATFORM_BRAND,
  getAllCourseManifests,
  getCourseCatalog,
  getCourseManifest,
  getCoursesByFilter,
  getStoredActiveCourseId,
  setStoredActiveCourseId,
} from './catalog';

export { COURSE_RUBRICS } from './rubrics';
export {
  assertValidCoursePack,
  assertValidLessonSection,
  getSpotBugCodeLines,
  isValidGansArenaData,
  isValidLessonTile,
  isValidOrderFlowData,
  isValidSpotBugData,
  isValidTrapDetectorData,
  validateCoursePack,
  validateGansArenaData,
  validateLessonSection,
  validateLessonTile,
  validateOrderFlowData,
  validateSpotBugData,
  validateTrapDetectorData,
} from './validation';
import { assertValidCoursePack } from './validation';

export {
  ALL_ICT_U1_FLASHCARDS,
  ALL_ICT_U2_FLASHCARDS,
  ALL_SOCIAL_U1_FLASHCARDS,
  ALL_SOCIAL_U2_FLASHCARDS,
  ALL_SOCIAL_U3_FLASHCARDS,
  ALL_SOCIAL_U4_FLASHCARDS,
  ALL_UNIT1_FLASHCARDS,
  ALL_UNIT2_FLASHCARDS,
  ALL_UNIT3_FLASHCARDS,
  ALL_UNIT4_FLASHCARDS,
  ICT_L1_RUBRIC_ACTIVITY,
  ICT_L2_RUBRIC_ACTIVITY,
  ICT_L3_RUBRIC_ACTIVITY,
  ICT_L4_RUBRIC_ACTIVITY,
  ICT_L5_RUBRIC_ACTIVITY,
  ICT_LESSON_1,
  ICT_LESSON_2,
  ICT_LESSON_3,
  ICT_LESSON_4,
  ICT_LESSON_5,
  ICT_PREP3_TERM1_PACK,
  ICT_U1_L1_FLASHCARDS,
  ICT_U1_L2_FLASHCARDS,
  ICT_U1_L3_FLASHCARDS,
  ICT_U1_L4_FLASHCARDS,
  ICT_U1_L5_FLASHCARDS,
  ICT_U2_L1_FLASHCARDS,
  ICT_U2_L1_RUBRIC_ACTIVITY,
  ICT_U2_L2_FLASHCARDS,
  ICT_U2_L2_RUBRIC_ACTIVITY,
  ICT_U2_L3_FLASHCARDS,
  ICT_U2_L3_RUBRIC_ACTIVITY,
  ICT_U2_L4_FLASHCARDS,
  ICT_U2_L4_RUBRIC_ACTIVITY,
  ICT_U2_L4_RUBRIC_TRAINING,
  ICT_U2_LESSON_1,
  ICT_U2_LESSON_2,
  ICT_U2_LESSON_3,
  ICT_U2_LESSON_4,
  SCIENCE_LESSON_1,
  SCIENCE_LESSON_2,
  SCIENCE_LESSON_3,
  SCIENCE_PREP3_TERM1_PACK,
  SCIENCE_U2_LESSON_1,
  SCIENCE_U2_LESSON_2,
  SCIENCE_U2_LESSON_3,
  SCIENCE_U3_LESSON_1,
  SCIENCE_U3_LESSON_2,
  SCIENCE_U4_LESSON_1,
  SCIENCE_U4_LESSON_2,
  SOCIAL_PREP3_TERM1_PACK,
  SOCIAL_U1_LESSON_1,
  SOCIAL_U1_LESSON_2,
  SOCIAL_U1_LESSON_3,
  SOC_U1_L1_FLASHCARDS,
  SOC_U1_L1_RUBRIC_GREEN_BLUE,
  SOC_U1_L1_RUBRIC_PANAMA_COASTS,
  SOC_U1_L2_FLASHCARDS,
  SOC_U1_L2_RUBRIC_EGYPT,
  SOC_U1_L2_RUBRIC_MACHU,
  SOC_U1_L3_FLASHCARDS,
  SOC_U1_L3_RUBRIC_MABO_RIGHTS,
  SOC_U1_L3_RUBRIC_MUSLIM_DOUBLE_EDGE,
  UNIT1_EXAM_BANK,
  SOCIAL_U2_LESSON_1,
  SOCIAL_U2_LESSON_2,
  SOCIAL_U2_LESSON_3,
  SOC_U2_L1_FLASHCARDS,
  SOC_U2_L1_RUBRIC_FRASER_1804,
  SOC_U2_L1_RUBRIC_POPULAR,
  SOC_U2_L2_FLASHCARDS,
  SOC_U2_L2_RUBRIC_LONDON,
  SOC_U2_L2_RUBRIC_MONOPOLY,
  SOC_U2_L3_FLASHCARDS,
  SOC_U2_L3_RUBRIC_DEBT,
  SOC_U2_L3_RUBRIC_SUEZ,
  UNIT1_SOCIAL_EXAM_BANK,
  UNIT1_SOCIAL_PACK,
  SOCIAL_U3_LESSON_1,
  SOCIAL_U3_LESSON_2,
  SOCIAL_U3_LESSON_3,
  SOC_U3_L1_FLASHCARDS,
  SOC_U3_L1_RUBRIC_FORESTS,
  SOC_U3_L1_RUBRIC_GRASSLANDS,
  SOC_U3_L2_FLASHCARDS,
  SOC_U3_L2_RUBRIC_FRESHWATER,
  SOC_U3_L2_RUBRIC_MARINE,
  SOC_U3_L3_FLASHCARDS,
  SOC_U3_L3_RUBRIC_CAUSES_IMPACTS,
  SOC_U3_L3_RUBRIC_INDIVIDUAL_ZERO,
  UNIT2_SOCIAL_EXAM_BANK,
  UNIT2_SOCIAL_PACK,
  SOCIAL_U4_LESSON_1,
  SOCIAL_U4_LESSON_2,
  SOC_U4_L1_FLASHCARDS,
  SOC_U4_L1_RUBRIC_CAUSES,
  SOC_U4_L1_RUBRIC_OCCUPATION,
  SOC_U4_L2_FLASHCARDS,
  SOC_U4_L2_RUBRIC_FARID,
  SOC_U4_L2_RUBRIC_KAMIL,
  UNIT3_SOCIAL_EXAM_BANK,
  UNIT3_SOCIAL_PACK,
  ALL_MATH_U1_FLASHCARDS,
  ALL_MATH_U2_FLASHCARDS,
  MATH_PREP3_TERM1_PACK,
  MATH_U1_L1_FLASHCARDS,
  MATH_U1_L1_RUBRIC_COMPARE,
  MATH_U1_L1_RUBRIC_SIMPLIFY,
  MATH_U1_L2_FLASHCARDS,
  MATH_U1_L2_RUBRIC_FLOWERBED,
  MATH_U1_L2_RUBRIC_POLYGONS,
  MATH_U1_LESSON_1,
  MATH_U1_LESSON_2,
  MATH_U2_L1_FLASHCARDS,
  MATH_U2_L1_RUBRIC_Q12,
  MATH_U2_L1_RUBRIC_Q13,
  MATH_U2_L2_FLASHCARDS,
  MATH_U2_L2_RUBRIC_Q12,
  MATH_U2_L2_RUBRIC_Q13,
  MATH_U2_L3_FLASHCARDS,
  MATH_U2_L3_RUBRIC_Q15,
  MATH_U2_L3_RUBRIC_Q17,
  MATH_U2_L4_FLASHCARDS,
  MATH_U2_L4_RUBRIC_Q10,
  MATH_U2_L4_RUBRIC_Q11,
  MATH_U2_L5_FLASHCARDS,
  MATH_U2_L5_RUBRIC_Q15,
  MATH_U2_L5_RUBRIC_Q16,
  MATH_U2_LESSON_1,
  MATH_U2_LESSON_2,
  MATH_U2_LESSON_3,
  MATH_U2_LESSON_4,
  MATH_U2_LESSON_5,
  UNIT1_MATH_EXAM_BANK,
  UNIT1_MATH_PACK,
  UNIT2_MATH_EXAM_BANK,
  UNIT2_MATH_PACK,
  MATH_U3A_FLASHCARDS,
  MATH_U3_L1_FLASHCARDS,
  MATH_U3_L1_RUBRIC_Q10,
  MATH_U3_L1_RUBRIC_Q12,
  MATH_U3_L2_FLASHCARDS,
  MATH_U3_L2_RUBRIC_Q11,
  MATH_U3_L2_RUBRIC_Q15,
  MATH_U3_L3_FLASHCARDS,
  MATH_U3_L3_RUBRIC_Q12,
  MATH_U3_L3_RUBRIC_Q14,
  MATH_U3_LESSON_1,
  MATH_U3_LESSON_2,
  MATH_U3_LESSON_3,
  MATH_U3_L4_FLASHCARDS,
  MATH_U3_L4_RUBRIC_Q17,
  MATH_U3_L4_RUBRIC_Q19,
  MATH_U3_L5_FLASHCARDS,
  MATH_U3_L5_RUBRIC_Q14,
  MATH_U3_L5_RUBRIC_Q17,
  MATH_U3_L6_FLASHCARDS,
  MATH_U3_L6_RUBRIC_Q21,
  MATH_U3_L6_RUBRIC_Q22,
  MATH_U3_L7_FLASHCARDS,
  MATH_U3_L7_RUBRIC_Q19,
  MATH_U3_L7_RUBRIC_Q20,
  MATH_U3_LESSON_4,
  MATH_U3_LESSON_5,
  MATH_U3_LESSON_6,
  MATH_U3_LESSON_7,
  UNIT3_MATH_EXAM_BANK,
  UNIT3_MATH_PACK,
  ALL_MATH_U4_FLASHCARDS,
  MATH_U4_L1_FLASHCARDS,
  MATH_U4_L1_RUBRIC_Q12,
  MATH_U4_L1_RUBRIC_Q16,
  MATH_U4_LESSON_1,
  UNIT4_MATH_EXAM_BANK,
  UNIT4_MATH_PACK,
  UNIT4_SOCIAL_EXAM_BANK,
  UNIT4_SOCIAL_PACK,
  UNIT1_ICT_EXAM_BANK,
  UNIT1_ICT_PACK,
  UNIT1_SCIENCE_PACK,
  UNIT2_EXAM_BANK,
  UNIT2_ICT_EXAM_BANK,
  UNIT2_ICT_PACK,
  UNIT2_SCIENCE_PACK,
  UNIT3_EXAM_BANK,
  UNIT3_SCIENCE_PACK,
  UNIT4_EXAM_BANK,
  UNIT4_SCIENCE_PACK,
  ALL_ARABIC_FLASHCARDS,
  ALL_ARABIC_RUBRICS,
  ALL_ARABIC_U1_FLASHCARDS,
  ALL_ARABIC_U1_RUBRICS,
  ALL_ARABIC_U2_FLASHCARDS,
  ALL_ARABIC_U2_RUBRICS,
  ALL_ARABIC_U3_FLASHCARDS,
  ALL_ARABIC_U3_RUBRICS,
  ARABIC_PREP3_TERM1_PACK,
  FULL_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_PACK,
  UNIT2_ARABIC_EXAM_BANK,
  UNIT2_ARABIC_PACK,
  UNIT3_ARABIC_EXAM_BANK,
  UNIT3_ARABIC_PACK,
  ALL_ENGLISH_FLASHCARDS,
  ALL_ENGLISH_RUBRICS,
  ALL_ENGLISH_U1_FLASHCARDS,
  ALL_ENGLISH_U1_RUBRICS,
  ALL_ENGLISH_U2_FLASHCARDS,
  ALL_ENGLISH_U2_RUBRICS,
  ALL_ENGLISH_U3_FLASHCARDS,
  ALL_ENGLISH_U3_RUBRICS,
  ALL_ENGLISH_U4_FLASHCARDS,
  ALL_ENGLISH_U4_RUBRICS,
  ALL_ENGLISH_U5_FLASHCARDS,
  ALL_ENGLISH_U5_RUBRICS,
  ALL_ENGLISH_U6_FLASHCARDS,
  ALL_ENGLISH_U6_RUBRICS,
  ENGLISH_PREP3_TERM1_PACK,
  FULL_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_PACK,
  UNIT2_ENGLISH_EXAM_BANK,
  UNIT2_ENGLISH_PACK,
  UNIT3_ENGLISH_EXAM_BANK,
  UNIT3_ENGLISH_PACK,
  UNIT4_ENGLISH_EXAM_BANK,
  UNIT4_ENGLISH_PACK,
  UNIT5_ENGLISH_EXAM_BANK,
  UNIT5_ENGLISH_PACK,
  UNIT6_ENGLISH_EXAM_BANK,
  UNIT6_ENGLISH_PACK,
};

const COURSE_PACK_REGISTRY: Record<string, CoursePack> = {
  'prep3-term1-science': assertValidCoursePack(SCIENCE_PREP3_TERM1_PACK),
  'prep3-term1-ict': assertValidCoursePack(ICT_PREP3_TERM1_PACK),
  'prep3-term1-social': assertValidCoursePack(SOCIAL_PREP3_TERM1_PACK),
  'prep3-term1-math': assertValidCoursePack(MATH_PREP3_TERM1_PACK),
  'prep3-term1-arabic': assertValidCoursePack(ARABIC_PREP3_TERM1_PACK),
  'prep3-term1-english': assertValidCoursePack(ENGLISH_PREP3_TERM1_PACK),
};

export function getAllCoursePacks(): CoursePack[] {
  return Object.values(COURSE_PACK_REGISTRY);
}

export function getActivePhase1CoursePack(): CoursePack {
  return SCIENCE_PREP3_TERM1_PACK;
}

export function getCoursePackById(courseId: string): CoursePack | undefined {
  const normalized = typeof courseId === 'string' ? courseId.trim() : '';
  if (!normalized) return undefined;
  return Object.hasOwn(COURSE_PACK_REGISTRY, normalized)
    ? COURSE_PACK_REGISTRY[normalized]
    : undefined;
}

export function getAllUnits(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
): UnitPack[] {
  return getCoursePackById(courseId)?.units ?? [];
}

export function getAllLessons(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
): LessonPack[] {
  return getAllUnits(courseId).flatMap((u) => u.lessons);
}

export function getLessonPack(
  courseId: string,
  lessonId: string,
): LessonPack | undefined {
  const pack = getCoursePackById(courseId);
  if (!pack) return undefined;
  const trimmedLessonId = typeof lessonId === 'string' ? lessonId.trim() : '';
  for (const unit of pack.units) {
    const found = unit.lessons.find((l) => l.id === trimmedLessonId);
    if (found) return found;
  }
  return undefined;
}

export function getLessonById(lessonId: string): LessonPack | undefined {
  const trimmed = typeof lessonId === 'string' ? lessonId.trim() : '';
  for (const pack of getAllCoursePacks()) {
    for (const unit of pack.units) {
      const found = unit.lessons.find((l) => l.id === trimmed);
      if (found) return found;
    }
  }
  return undefined;
}

export function getNextLessonPack(
  courseId: string,
  lessonId: string,
): LessonPack | undefined {
  const lessons = getAllLessons(courseId);
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0 || idx >= lessons.length - 1) return undefined;
  return lessons[idx + 1];
}

export function getPreviousLessonPack(
  courseId: string,
  lessonId: string,
): LessonPack | undefined {
  const lessons = getAllLessons(courseId);
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return lessons[idx - 1];
}

export function getFlashcardsForCourse(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
  lessonId?: string,
): FlashcardItem[] {
  const lessons = getAllLessons(courseId);
  if (lessonId) {
    return lessons.find((l) => l.id === lessonId)?.flashcards ?? [];
  }
  return lessons.flatMap((l) => l.flashcards);
}

export function getExamBankForCourse(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
): ExamQuestion[] {
  return getAllUnits(courseId).flatMap((u) => u.examBank);
}

export function getCourseMediaAssets(
  courseId: string = ACTIVE_PHASE1_COURSE_ID,
): string[] {
  const pack = getCoursePackById(courseId);
  if (!pack) return [];
  const all = new Set<string>(pack.mediaAssets ?? []);
  for (const unit of pack.units) {
    for (const asset of unit.mediaAssets ?? []) all.add(asset);
    for (const lesson of unit.lessons) {
      for (const asset of lesson.mediaAssets ?? []) all.add(asset);
    }
  }
  return Array.from(all);
}
