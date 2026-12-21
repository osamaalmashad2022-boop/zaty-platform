import {
  runCodeLabChecks,
  runPython,
  terminateSkulptWorker,
} from '@/lib/python/skulptRunner';
import { createRealSkulptWorkerConstructor } from '@/lib/python/__tests__/skulptWorkerFixture';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';
import { getSpotBugCodeLines, validateLessonSection } from '@/content/validation';
import type { LessonPack, LessonTile } from '@/types/curriculum';
import {
  ICT_SOURCE_TAG_MCQ_MARKER,
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_MARKER,
  ICT_SOURCE_TAG_TF_PREFIX,
} from '../prep3-term1-ict/constants';

export {
  ICT_SOURCE_TAG_MCQ_MARKER,
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_MARKER,
  ICT_SOURCE_TAG_TF_PREFIX,
};

const BANNED_TERM_RE =
  /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;
const FAKE_TERM2_RE = /prep3-term2|الترم الثاني|الفصل الدراسي الثاني/;
const NON_TEXTBOOK_METHOD_RE = /\b(isdigit|isupper|islower|isalpha|isalnum|isnumeric)\b/;
const FOR_IN_RANGE_RE = /\bfor\s+[A-Za-z_][A-Za-z0-9_]*\s+in\s+range\s*\(/g;

const MENTAL_MODEL_TILE_TYPES = new Set<LessonTile['type']>([
  'richText',
  'dataTable',
  'tabs',
  'staircaseList',
]);

export interface VerifyIctLessonContractOptions {
  unitNumber?: number;
  order: number;
  forbiddenRegexes: RegExp[];
  expectedTfCount: number;
  expectedMcqCount: number;
  forbidMembershipIn?: boolean;
  forbidNonTextbookMethodsInCoreChecks?: boolean;
}

export interface IctTextbookItemCounts {
  tfCount: number;
  mcqCount: number;
  gradedShortAnswerCount: number;
}

/**
 * Strips Python line comments (`# ...`) and string literal contents while keeping
 * empty `""` placeholders and newlines intact, without regex lookbehinds.
 */
export function stripPythonStringsAndComments(code: string): string {
  let out = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i]!;
    if (ch === '#') {
      while (i < len && code[i] !== '\n') {
        i += 1;
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      const triple = code.slice(i, i + 3);
      if (triple === '"""' || triple === "'''") {
        const delim = triple;
        i += 3;
        while (i < len) {
          if (code[i] === '\\') {
            i += 2;
            continue;
          }
          if (code.slice(i, i + 3) === delim) {
            i += 3;
            break;
          }
          i += 1;
        }
        out += '""';
        continue;
      }

      const quote = ch;
      i += 1;
      while (i < len) {
        const cur = code[i]!;
        if (cur === '\\') {
          i += 2;
          continue;
        }
        if (cur === quote || cur === '\n') {
          if (cur === quote) i += 1;
          if (cur === '\n') out += '\n';
          break;
        }
        i += 1;
      }
      out += '""';
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function collectPythonSnippetsForTile(tile: LessonTile): Array<{ label: string; snippet: string }> {
  if (tile.type === 'codeView') {
    return [{ label: `${tile.id}.code`, snippet: tile.data.code }];
  }
  if (tile.type === 'predictOutput' && typeof tile.data.code === 'string') {
    return [{ label: `${tile.id}.code`, snippet: tile.data.code }];
  }
  if (tile.type === 'spotBug' && tile.data.mode === 'code') {
    return [
      { label: `${tile.id}.code`, snippet: getSpotBugCodeLines(tile.data).join('\n') },
      { label: `${tile.id}.fixedLine`, snippet: tile.data.fixedLine },
    ];
  }
  if (tile.type === 'codeLab') {
    const snippets: Array<{ label: string; snippet: string }> = [
      { label: `${tile.id}.starterCode`, snippet: tile.data.starterCode },
      { label: `${tile.id}.solutionCode`, snippet: tile.data.solutionCode },
    ];
    for (const [idx, chip] of (tile.data.quickChips ?? []).entries()) {
      snippets.push({ label: `${tile.id}.quickChips[${idx}]`, snippet: chip });
    }
    return snippets;
  }
  return [];
}

function assertKnownToUnknownSnippets(
  tile: LessonTile,
  forbiddenRegexes: RegExp[],
  forbidMembershipIn: boolean,
): void {
  const snippets = collectPythonSnippetsForTile(tile);
  for (const { label, snippet } of snippets) {
    const cleaned = stripPythonStringsAndComments(snippet);

    for (const rawRe of forbiddenRegexes) {
      const re = new RegExp(rawRe.source, rawRe.flags.replace('g', ''));
      if (re.test(cleaned)) {
        throw new Error(
          `Known-to-Unknown violation in ${label}: matched forbidden pattern ${rawRe.toString()} in "${snippet}"`,
        );
      }
    }

    if (forbidMembershipIn) {
      const withoutForRange = cleaned.replace(FOR_IN_RANGE_RE, 'for_range(');
      if (/\bin\b/.test(withoutForRange)) {
        throw new Error(
          `Known-to-Unknown membership 'in' violation in ${label}: "${snippet}"`,
        );
      }
    }
  }
}

function assertNonTextbookMethodBan(tile: LessonTile): void {
  if (tile.type !== 'codeLab') return;

  const targets: Array<{ label: string; text: string }> = [
    { label: `${tile.id}.starterCode`, text: tile.data.starterCode },
    { label: `${tile.id}.solutionCode`, text: tile.data.solutionCode },
    ...(tile.data.quickChips ?? []).map((chip, idx) => ({
      label: `${tile.id}.quickChips[${idx}]`,
      text: chip,
    })),
  ];

  for (const check of tile.data.checks) {
    if (check.label) {
      targets.push({ label: `${tile.id}.checks[${check.id}].label`, text: check.label });
    }
    if (check.expectedOutputRegex) {
      targets.push({
        label: `${tile.id}.checks[${check.id}].expectedOutputRegex`,
        text: check.expectedOutputRegex,
      });
    }
    if (check.contains !== undefined) {
      const needles = Array.isArray(check.contains) ? check.contains : [check.contains];
      for (const needle of needles) {
        targets.push({ label: `${tile.id}.checks[${check.id}].contains`, text: needle });
      }
    }
  }

  for (const { label, text } of targets) {
    const match = NON_TEXTBOOK_METHOD_RE.exec(text);
    if (match) {
      throw new Error(
        `Non-textbook method "${match[1]}" forbidden in core codeLab ${label}`,
      );
    }
  }
}

/**
 * Counts textbook T/F items, textbook MCQ items, and graded practical shortAnswer items
 * inside an ICT `LessonPack` using the standardized `sourceTag` markers.
 */
export function countIctTextbookItems(lesson: LessonPack): IctTextbookItemCounts {
  let tfCount = 0;
  let mcqCount = 0;
  let gradedShortAnswerCount = 0;

  for (const section of lesson.sections) {
    for (const tile of section.tiles) {
      if (tile.type === 'mcqQuestion') {
        const tag = tile.data.sourceTag ?? '';
        if (tag.includes('كتاب الوزارة') && tag.includes(ICT_SOURCE_TAG_TF_MARKER)) {
          tfCount += 1;
        } else if (tag.includes('كتاب الوزارة') && tag.includes(ICT_SOURCE_TAG_MCQ_MARKER)) {
          mcqCount += 1;
        }
      } else if (
        tile.type === 'shortAnswer' &&
        !tile.data.ungraded &&
        Boolean(tile.data.questionId)
      ) {
        gradedShortAnswerCount += 1;
      }
    }
  }

  return { tfCount, mcqCount, gradedShortAnswerCount };
}

function assertWorkedExampleFading(lesson: LessonPack): void {
  const flatTiles: Array<{
    sectionIdx: number;
    tileIdx: number;
    globalIdx: number;
    tile: LessonTile;
  }> = [];

  let globalIdx = 0;
  for (let sectionIdx = 0; sectionIdx < lesson.sections.length; sectionIdx += 1) {
    const section = lesson.sections[sectionIdx]!;
    for (let tileIdx = 0; tileIdx < section.tiles.length; tileIdx += 1) {
      const tile = section.tiles[tileIdx]!;
      flatTiles.push({ sectionIdx, tileIdx, globalIdx, tile });
      globalIdx += 1;
    }
  }

  // Every predictOutput tile must be preceded by a foundational mental-model tile
  // in the same section or in the immediately preceding section.
  for (const entry of flatTiles) {
    if (entry.tile.type !== 'predictOutput') continue;
    const section = lesson.sections[entry.sectionIdx]!;
    const hasModelInSameSectionBefore = section.tiles
      .slice(0, entry.tileIdx)
      .some((t) => MENTAL_MODEL_TILE_TYPES.has(t.type));
    const prevSection =
      entry.sectionIdx > 0 ? lesson.sections[entry.sectionIdx - 1] : undefined;
    const hasModelInPrevSection = prevSection
      ? prevSection.tiles.some((t) => MENTAL_MODEL_TILE_TYPES.has(t.type))
      : false;

    if (!hasModelInSameSectionBefore && !hasModelInPrevSection) {
      throw new Error(
        `PRIMM violation on ${entry.tile.id} (${section.id}): predictOutput must be preceded by a mental-model tile (richText/dataTable/tabs/staircaseList)`,
      );
    }
  }

  const codeViewIndices = flatTiles
    .filter((e) => e.tile.type === 'codeView')
    .map((e) => e.globalIdx);
  const codeLabEntries = flatTiles.filter(
    (e): e is typeof e & { tile: Extract<LessonTile, { type: 'codeLab' }> } =>
      e.tile.type === 'codeLab',
  );

  if (codeLabEntries.length > 0) {
    if (codeViewIndices.length === 0) {
      throw new Error(
        `Worked-Example Fading violation in ${lesson.id}: lesson contains codeLab without any preceding codeView example`,
      );
    }
    const firstCodeView = codeViewIndices[0]!;
    const firstCodeLab = codeLabEntries[0]!.globalIdx;
    if (firstCodeView > firstCodeLab) {
      throw new Error(
        `Worked-Example Fading violation in ${lesson.id}: codeView must precede the first codeLab`,
      );
    }
  }

  const fillIndices = codeLabEntries
    .filter((e) => e.tile.data.mode === 'fillLine')
    .map((e) => e.globalIdx);
  const scaffoldIndices = codeLabEntries
    .filter((e) => e.tile.data.mode === 'scaffolded')
    .map((e) => e.globalIdx);
  const freeIndices = codeLabEntries
    .filter((e) => e.tile.data.mode === 'freeRun')
    .map((e) => e.globalIdx);

  if (codeLabEntries.length > 0) {
    if (fillIndices.length === 0) {
      throw new Error(
        `Worked-Example Fading violation in ${lesson.id}: missing required fillLine codeLab stage`,
      );
    }
    if (scaffoldIndices.length === 0) {
      throw new Error(
        `Worked-Example Fading violation in ${lesson.id}: missing required scaffolded codeLab stage`,
      );
    }
    if (freeIndices.length === 0) {
      throw new Error(
        `Worked-Example Fading violation in ${lesson.id}: missing required freeRun codeLab stage`,
      );
    }
  }

  if (
    fillIndices.length > 0 &&
    scaffoldIndices.length > 0 &&
    fillIndices[fillIndices.length - 1]! > scaffoldIndices[0]!
  ) {
    throw new Error(
      `Worked-Example Fading violation in ${lesson.id}: fillLine codeLab must precede scaffolded codeLab`,
    );
  }
  if (
    scaffoldIndices.length > 0 &&
    freeIndices.length > 0 &&
    scaffoldIndices[scaffoldIndices.length - 1]! > freeIndices[0]!
  ) {
    throw new Error(
      `Worked-Example Fading violation in ${lesson.id}: scaffolded codeLab must precede freeRun codeLab`,
    );
  }
  if (
    fillIndices.length > 0 &&
    freeIndices.length > 0 &&
    fillIndices[fillIndices.length - 1]! > freeIndices[0]!
  ) {
    throw new Error(
      `Worked-Example Fading violation in ${lesson.id}: fillLine codeLab must precede freeRun codeLab`,
    );
  }
}

async function executeLessonPythonTiles(lesson: LessonPack): Promise<void> {
  const prevWorkerDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'Worker');
  terminateSkulptWorker();
  Object.defineProperty(globalThis, 'Worker', {
    configurable: true,
    writable: true,
    value: createRealSkulptWorkerConstructor(),
  });

  try {
    for (const section of lesson.sections) {
      for (const tile of section.tiles) {
        if (tile.type === 'codeView' && tile.data.runnable !== false) {
          const res = await runPython(tile.data.code, {
            hiddenPrefix: tile.data.hiddenPrefix,
            files: tile.data.files,
            onInputRequest: async () => '5',
          });
          if (!res.ok) {
            throw new Error(
              `Skulpt execution failed for codeView ${tile.id}: ${res.error?.rawMessage ?? 'unknown error'}`,
            );
          }
        } else if (
          tile.type === 'predictOutput' &&
          typeof tile.data.code === 'string' &&
          tile.data.runnable !== false
        ) {
          const res = await runPython(tile.data.code, {
            hiddenPrefix: tile.data.hiddenPrefix,
            files: tile.data.files,
            stdinQueue: tile.data.stdin ? [...tile.data.stdin] : undefined,
            onInputRequest: async () => '5',
          });
          if (!res.ok) {
            throw new Error(
              `Skulpt execution failed for predictOutput ${tile.id}: ${res.error?.rawMessage ?? 'unknown error'}`,
            );
          }
          if (tile.data.expectedOutput !== undefined) {
            const actual = res.stdout.replace(/\r\n/g, '\n').trim();
            const expected = tile.data.expectedOutput.replace(/\r\n/g, '\n').trim();
            if (actual !== expected) {
              throw new Error(
                `predictOutput ${tile.id} stdout mismatch: expected "${expected}", got "${actual}"`,
              );
            }
            const correctOpts = tile.data.options.filter((o) => o.isCorrect);
            if (correctOpts.length !== 1) {
              throw new Error(
                `predictOutput ${tile.id} must mark exactly one correct option (found ${correctOpts.length})`,
              );
            }
            const normalizePredictVal = (v: string) => v.replace(/\r\n/g, '\n').trim();
            const correctOpt = correctOpts[0]!;
            const expectedFromOption = normalizePredictVal(
              correctOpt.expectedOutput ?? correctOpt.text,
            );
            if (expectedFromOption !== actual) {
              throw new Error(
                `predictOutput ${tile.id} correct option "${correctOpt.id}" (${expectedFromOption}) does not match observed stdout "${actual}"`,
              );
            }
            for (const opt of tile.data.options) {
              if (!opt.isCorrect) {
                const wrongVal = normalizePredictVal(opt.expectedOutput ?? opt.text);
                if (wrongVal === actual) {
                  throw new Error(
                    `predictOutput ${tile.id} distractor "${opt.id}" matches observed stdout "${actual}" while marked incorrect`,
                  );
                }
              }
            }
          }
        } else if (tile.type === 'spotBug' && tile.data.mode === 'code') {
          const lines = getSpotBugCodeLines(tile.data);
          const fixedLines = [...lines];
          fixedLines[tile.data.bugLine - 1] = tile.data.fixedLine;
          const fixedCode = fixedLines.join('\n');
          const res = await runPython(fixedCode, {
            onInputRequest: async () => '5',
          });
          if (!res.ok) {
            throw new Error(
              `Skulpt execution failed for fixed spotBug ${tile.id}: ${res.error?.rawMessage ?? 'unknown error'}\nCode:\n${fixedCode}`,
            );
          }
        } else if (tile.type === 'codeLab') {
          if (tile.data.checks.length === 0) {
            throw new Error(`codeLab ${tile.id} must define at least one check`);
          }
          if (tile.data.solutionCode.trim().length === 0) {
            throw new Error(`codeLab ${tile.id} must define non-empty solutionCode`);
          }
          const evalRes = await runCodeLabChecks(
            tile.data.solutionCode,
            tile.data.checks,
            tile.data.hiddenPrefix,
            3000,
            tile.data.files,
          );
          if (!evalRes.allPassed) {
            const failedSummary = evalRes.results
              .filter((r) => !r.passed)
              .map(
                (r) =>
                  `${r.checkId} (stdout="${r.stdout.trim()}", err="${r.error?.rawMessage ?? r.reasonAr ?? ''}")`,
              )
              .join('; ');
            throw new Error(
              `Skulpt checks failed for codeLab ${tile.id} solutionCode: ${failedSummary}`,
            );
          }
        }
      }
    }
  } finally {
    terminateSkulptWorker();
    if (prevWorkerDescriptor) {
      Object.defineProperty(globalThis, 'Worker', prevWorkerDescriptor);
    } else {
      delete (globalThis as Record<string, unknown>).Worker;
    }
  }
}

/**
 * Verifies all structural, pedagogical (Known-to-Unknown, Worked-Example Fading,
 * non-textbook method ban), textbook count, and live Skulpt execution invariants
 * for an authored ICT Unit 1 `LessonPack`.
 */
export async function verifyIctLessonContract(
  lesson: LessonPack,
  options: VerifyIctLessonContractOptions,
): Promise<void> {
  const unitNumber = options.unitNumber ?? 1;
  const expectedUnitId = `ict-p3t1-u${unitNumber}`;
  const expectedLessonId = `${expectedUnitId}-l${options.order}`;
  if (lesson.courseId !== 'prep3-term1-ict') {
    throw new Error(`Lesson ${lesson.id}: expected courseId "prep3-term1-ict", got "${lesson.courseId}"`);
  }
  if (lesson.unitId !== expectedUnitId) {
    throw new Error(`Lesson ${lesson.id}: expected unitId "${expectedUnitId}", got "${lesson.unitId}"`);
  }
  if (lesson.order !== options.order || lesson.id !== expectedLessonId) {
    throw new Error(
      `Lesson id/order mismatch: expected (${expectedLessonId}, ${options.order}), got (${lesson.id}, ${lesson.order})`,
    );
  }
  if (!isSafeCurriculumId(lesson.id) || lesson.id.length > 64) {
    throw new Error(`Unsafe lesson id: ${lesson.id}`);
  }

  const serializedLesson = JSON.stringify(lesson);
  if (BANNED_TERM_RE.test(serializedLesson)) {
    throw new Error(`Banned learner term found inside ${lesson.id}`);
  }
  if (FAKE_TERM2_RE.test(serializedLesson)) {
    throw new Error(`Forbidden Term 2 reference found inside ${lesson.id}`);
  }

  const seenSectionIds = new Set<string>();
  const seenTileIds = new Set<string>();
  const sectionPattern = new RegExp(`^${expectedUnitId}-l${options.order}-s\\d+$`);
  const forbidNonTextbookMethods = options.forbidNonTextbookMethodsInCoreChecks !== false;
  const forbidMembershipIn = options.forbidMembershipIn === true;

  for (const section of lesson.sections) {
    if (!isSafeCurriculumId(section.id) || section.id.length > 64 || !sectionPattern.test(section.id)) {
      throw new Error(`Invalid section id "${section.id}" in ${lesson.id}`);
    }
    if (seenSectionIds.has(section.id)) {
      throw new Error(`Duplicate section id "${section.id}" in ${lesson.id}`);
    }
    seenSectionIds.add(section.id);

    const validationErrors = validateLessonSection(section, lesson.id);
    if (validationErrors.length > 0) {
      throw new Error(`Tile validation errors in ${section.id}:\n- ${validationErrors.join('\n- ')}`);
    }

    for (const tile of section.tiles) {
      if (!isSafeBlockId(tile.id) || tile.id.length > 64) {
        throw new Error(`Unsafe tile id "${tile.id}" in ${section.id}`);
      }
      if (seenTileIds.has(tile.id)) {
        throw new Error(`Duplicate tile id "${tile.id}" in ${lesson.id}`);
      }
      seenTileIds.add(tile.id);

      assertKnownToUnknownSnippets(tile, options.forbiddenRegexes, forbidMembershipIn);
      if (forbidNonTextbookMethods) {
        assertNonTextbookMethodBan(tile);
      }

      if (tile.type === 'mcqQuestion') {
        if (!tile.data.options.some((o) => o.isCorrect)) {
          throw new Error(`mcqQuestion ${tile.id} must have at least one correct option`);
        }
        if (tile.data.explanation.trim().length === 0) {
          throw new Error(`mcqQuestion ${tile.id} must have a non-empty explanation`);
        }
        for (const opt of tile.data.options) {
          if (opt.feedback.trim().length === 0) {
            throw new Error(`mcqQuestion ${tile.id} option ${opt.id} must have non-empty feedback`);
          }
        }
        const tag = tile.data.sourceTag ?? '';
        if (tag.includes(ICT_SOURCE_TAG_TF_MARKER) && tile.data.options.length !== 2) {
          throw new Error(`T/F mcqQuestion ${tile.id} must have exactly 2 options`);
        }
        if (tag.includes(ICT_SOURCE_TAG_MCQ_MARKER) && tile.data.options.length < 4) {
          throw new Error(`MCQ mcqQuestion ${tile.id} must have at least 4 options`);
        }
      } else if (tile.type === 'predictOutput') {
        const correctOpts = tile.data.options.filter((o) => o.isCorrect);
        if (correctOpts.length !== 1) {
          throw new Error(
            `predictOutput ${tile.id} must mark exactly one correct option (found ${correctOpts.length})`,
          );
        }
        for (const opt of tile.data.options) {
          if (opt.feedback.trim().length === 0) {
            throw new Error(`predictOutput ${tile.id} option ${opt.id} must have non-empty feedback`);
          }
        }
      }
    }
  }

  assertWorkedExampleFading(lesson);

  const counts = countIctTextbookItems(lesson);
  if (counts.tfCount !== options.expectedTfCount) {
    throw new Error(
      `${lesson.id}: expected ${options.expectedTfCount} textbook T/F questions (sourceTag containing "${ICT_SOURCE_TAG_TF_MARKER}"), found ${counts.tfCount}`,
    );
  }
  if (counts.mcqCount !== options.expectedMcqCount) {
    throw new Error(
      `${lesson.id}: expected ${options.expectedMcqCount} textbook MCQ questions (sourceTag containing "${ICT_SOURCE_TAG_MCQ_MARKER}"), found ${counts.mcqCount}`,
    );
  }
  if (counts.gradedShortAnswerCount < 1) {
    throw new Error(
      `${lesson.id}: expected at least 1 graded shortAnswer activity tile`,
    );
  }

  await executeLessonPythonTiles(lesson);
}
