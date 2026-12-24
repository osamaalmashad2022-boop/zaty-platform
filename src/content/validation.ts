import type {
  CoursePack,
  InteractiveDispersionLabData,
  InteractiveGansArenaData,
  InteractiveLineSlopeData,
  InteractiveQuadraticExplorerData,
  InteractiveTrapDetectorData,
  InteractiveTrigTriangleData,
  LessonSection,
  LessonTile,
  OrderFlowBuilderTileData,
  SpotBugCodeTileData,
  SpotBugTileData,
  WorkedExampleTileData,
} from '@/types/curriculum';

/**
 * Resolves the displayable source lines for a code-mode SpotBug tile.
 */
export function getSpotBugCodeLines(data: SpotBugCodeTileData): string[] {
  if (Array.isArray(data.codeLines)) {
    return data.codeLines;
  }
  if (typeof data.code !== 'string' || data.code.length === 0) {
    return [];
  }
  return data.code.replace(/\r\n/g, '\n').split('\n');
}

/**
 * Validates a `spotBug` tile's authored code lines / step items and target bug pointer.
 */
export function validateSpotBugData(
  data: SpotBugTileData | null | undefined,
  context = 'spotBug',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }

  if (data.mode === 'code') {
    if (typeof data.code !== 'string' || data.code.length === 0) {
      errors.push(`${context}: code mode requires a non-empty code string`);
    }
    const lines = getSpotBugCodeLines(data);
    if (lines.length === 0) {
      errors.push(`${context}: code mode must contain at least one source line`);
    } else if (
      !Number.isInteger(data.bugLine) ||
      data.bugLine < 1 ||
      data.bugLine > lines.length
    ) {
      errors.push(
        `${context}: bugLine (${String(data.bugLine)}) must identify a line in 1..${lines.length}`,
      );
    }
    return errors;
  }

  if (data.mode === 'steps') {
    if (!Array.isArray(data.items) || data.items.length === 0) {
      errors.push(`${context}: steps mode requires at least one item`);
      return errors;
    }

    const itemIds = new Set<string>();
    for (const item of data.items) {
      if (!item || typeof item.id !== 'string' || item.id.trim().length === 0) {
        errors.push(`${context}: every step item must have a non-empty id`);
      } else if (itemIds.has(item.id)) {
        errors.push(`${context}: duplicate step item id "${item.id}"`);
      } else {
        itemIds.add(item.id);
      }
    }

    if (typeof data.bugItemId !== 'string' || !itemIds.has(data.bugItemId)) {
      errors.push(
        `${context}: bugItemId (${String(data.bugItemId)}) must identify an item in items`,
      );
    }
    return errors;
  }

  errors.push(`${context}: unsupported spotBug mode`);
  return errors;
}

export function isValidSpotBugData(data: SpotBugTileData | null | undefined): boolean {
  return validateSpotBugData(data).length === 0;
}

/**
 * Validates an `orderFlowBuilder` tile's items and `correctOrder` permutation.
 */
export function validateOrderFlowData(
  data: OrderFlowBuilderTileData | null | undefined,
  context = 'orderFlowBuilder',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (!Array.isArray(data.items) || data.items.length === 0) {
    errors.push(`${context}: items must contain at least one entry`);
    return errors;
  }

  const itemIds = new Set<string>();
  for (const item of data.items) {
    if (!item || typeof item.id !== 'string' || item.id.trim().length === 0) {
      errors.push(`${context}: every item must have a non-empty id`);
    } else if (itemIds.has(item.id)) {
      errors.push(`${context}: duplicate item id "${item.id}"`);
    } else {
      itemIds.add(item.id);
    }
  }

  if (!Array.isArray(data.correctOrder) || data.correctOrder.length !== data.items.length) {
    errors.push(
      `${context}: correctOrder length (${Array.isArray(data.correctOrder) ? data.correctOrder.length : 'invalid'}) must match items length (${data.items.length})`,
    );
    return errors;
  }

  const seenOrderIds = new Set<string>();
  for (const id of data.correctOrder) {
    if (typeof id !== 'string' || !itemIds.has(id)) {
      errors.push(`${context}: correctOrder references unknown item id "${String(id)}"`);
    } else if (seenOrderIds.has(id)) {
      errors.push(`${context}: correctOrder contains duplicate item id "${id}"`);
    } else {
      seenOrderIds.add(id);
    }
  }

  return errors;
}

export function isValidOrderFlowData(
  data: OrderFlowBuilderTileData | null | undefined,
): boolean {
  return validateOrderFlowData(data).length === 0;
}

/**
 * Validates an `interactiveSim` (`trapDetector`) card, rejecting all-safe cards with no traps.
 */
export function validateTrapDetectorData(
  data: InteractiveTrapDetectorData | null | undefined,
  context = 'interactiveSim(trapDetector)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (!Array.isArray(data.items) || data.items.length === 0) {
    errors.push(`${context}: items must contain at least one entry`);
    return errors;
  }

  const itemIds = new Set<string>();
  let trapCount = 0;
  for (const item of data.items) {
    if (!item || typeof item.id !== 'string' || item.id.trim().length === 0) {
      errors.push(`${context}: every item must have a non-empty id`);
    } else if (itemIds.has(item.id)) {
      errors.push(`${context}: duplicate item id "${item.id}"`);
    } else {
      itemIds.add(item.id);
    }
    if (item && item.isTrap === true) {
      trapCount += 1;
    }
  }

  if (trapCount === 0) {
    errors.push(`${context}: card must contain at least one trap item`);
  }

  return errors;
}

export function isValidTrapDetectorData(
  data: InteractiveTrapDetectorData | null | undefined,
): boolean {
  return validateTrapDetectorData(data).length === 0;
}

/**
 * Validates an `interactiveSim` (`gansArena`) tile, requiring at least one well-formed round.
 */
export function validateGansArenaData(
  data: InteractiveGansArenaData | null | undefined,
  context = 'interactiveSim(gansArena)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  const rounds = data.rounds as unknown;
  if (!Array.isArray(rounds) || rounds.length === 0) {
    errors.push(`${context}: rounds must contain at least one round`);
    return errors;
  }

  const roundIds = new Set<string>();
  for (let i = 0; i < rounds.length; i += 1) {
    const round = rounds[i] as Record<string, unknown> | null | undefined;
    if (!round || typeof round !== 'object') {
      errors.push(`${context}: round ${i + 1} must be an object`);
      continue;
    }
    if (typeof round.id !== 'string' || round.id.trim().length === 0) {
      errors.push(`${context}: round ${i + 1} must have a non-empty id`);
    } else if (roundIds.has(round.id)) {
      errors.push(`${context}: duplicate round id "${round.id}"`);
    } else {
      roundIds.add(round.id);
    }

    if (typeof round.roundNumber !== 'number' || !Number.isFinite(round.roundNumber)) {
      errors.push(`${context}: round "${String(round.id)}" requires a finite roundNumber`);
    }
    if (typeof round.realismScore !== 'number' || !Number.isFinite(round.realismScore)) {
      errors.push(`${context}: round "${String(round.id)}" requires a finite realismScore`);
    }
    if (typeof round.fooledDiscriminator !== 'boolean') {
      errors.push(
        `${context}: round "${String(round.id)}" requires boolean fooledDiscriminator`,
      );
    }
    if (typeof round.generatorOutput !== 'string' || round.generatorOutput.trim().length === 0) {
      errors.push(`${context}: round "${String(round.id)}" requires non-empty generatorOutput`);
    }
    if (typeof round.feedbackCorrect !== 'string' || round.feedbackCorrect.trim().length === 0) {
      errors.push(`${context}: round "${String(round.id)}" requires non-empty feedbackCorrect`);
    }
    if (typeof round.feedbackWrong !== 'string' || round.feedbackWrong.trim().length === 0) {
      errors.push(`${context}: round "${String(round.id)}" requires non-empty feedbackWrong`);
    }
  }

  return errors;
}

export function isValidGansArenaData(
  data: InteractiveGansArenaData | null | undefined,
): boolean {
  return validateGansArenaData(data).length === 0;
}

/**
 * Validates a display-only `workedExample` tile's problem, numbered steps, and final answer.
 */
export function validateWorkedExampleData(
  data: WorkedExampleTileData | null | undefined,
  context = 'workedExample',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (data.title !== undefined && (typeof data.title !== 'string' || data.title.trim().length === 0)) {
    errors.push(`${context}: title must be a non-empty string when provided`);
  }
  if (typeof data.problem !== 'string' || data.problem.trim().length === 0) {
    errors.push(`${context}: problem must be a non-empty string`);
  }
  if (
    data.given !== undefined &&
    (!Array.isArray(data.given) || data.given.some((item) => typeof item !== 'string'))
  ) {
    errors.push(`${context}: given must be an array of strings when provided`);
  }
  if (typeof data.finalAnswer !== 'string' || data.finalAnswer.trim().length === 0) {
    errors.push(`${context}: finalAnswer must be a non-empty string`);
  }
  if (data.checkNote !== undefined && typeof data.checkNote !== 'string') {
    errors.push(`${context}: checkNote must be a string when provided`);
  }

  const steps = data.steps as unknown;
  if (!Array.isArray(steps) || steps.length === 0) {
    errors.push(`${context}: steps must contain at least one step`);
    return errors;
  }

  const stepIds = new Set<string>();
  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i] as Record<string, unknown> | null | undefined;
    if (!step || typeof step !== 'object') {
      errors.push(`${context}: step ${i + 1} must be an object`);
      continue;
    }
    const trimmedId = typeof step.id === 'string' ? step.id.trim() : '';
    if (trimmedId.length === 0) {
      errors.push(`${context}: step ${i + 1} must have a non-empty id`);
    } else if (stepIds.has(trimmedId)) {
      errors.push(`${context}: duplicate step id "${trimmedId}"`);
    } else {
      stepIds.add(trimmedId);
    }
    if (typeof step.label !== 'string' || step.label.trim().length === 0) {
      errors.push(`${context}: step "${String(step.id)}" requires a non-empty label`);
    }
    if (typeof step.justification !== 'string' || step.justification.trim().length === 0) {
      errors.push(`${context}: step "${String(step.id)}" requires a non-empty justification`);
    }
    if (step.formula !== undefined && typeof step.formula !== 'string') {
      errors.push(`${context}: step "${String(step.id)}" formula must be a string`);
    }
  }

  return errors;
}

export function isValidWorkedExampleData(
  data: WorkedExampleTileData | null | undefined,
): boolean {
  return validateWorkedExampleData(data).length === 0;
}

function validateOptionalRange(
  errors: string[],
  context: string,
  label: string,
  min: unknown,
  max: unknown,
  step: unknown,
  initials: Array<{ name: string; value: unknown; required?: boolean }>,
): void {
  if (min !== undefined && (typeof min !== 'number' || !Number.isFinite(min))) {
    errors.push(`${context}: min${label} must be a finite number`);
  }
  if (max !== undefined && (typeof max !== 'number' || !Number.isFinite(max))) {
    errors.push(`${context}: max${label} must be a finite number`);
  }
  if (step !== undefined && (typeof step !== 'number' || !Number.isFinite(step) || step <= 0)) {
    errors.push(`${context}: step${label} must be a finite number > 0`);
  }
  const hasValidMin = typeof min === 'number' && Number.isFinite(min);
  const hasValidMax = typeof max === 'number' && Number.isFinite(max);
  if (hasValidMin && hasValidMax && min >= max) {
    errors.push(`${context}: min${label} (${min}) must be strictly less than max${label} (${max})`);
  }

  for (const item of initials) {
    if (item.value === undefined) {
      if (item.required) {
        errors.push(`${context}: ${item.name} must be a finite number`);
      }
      continue;
    }
    if (typeof item.value !== 'number' || !Number.isFinite(item.value)) {
      errors.push(`${context}: ${item.name} must be a finite number`);
      continue;
    }
    if (hasValidMin && item.value < min) {
      errors.push(`${context}: ${item.name} (${item.value}) must be >= min${label} (${min})`);
    }
    if (hasValidMax && item.value > max) {
      errors.push(`${context}: ${item.name} (${item.value}) must be <= max${label} (${max})`);
    }
  }
}

function validateTargetChallengeBase(
  errors: string[],
  context: string,
  challenge: Record<string, unknown>,
): void {
  if (typeof challenge.prompt !== 'string' || challenge.prompt.trim().length === 0) {
    errors.push(`${context}: targetChallenge.prompt must be a non-empty string`);
  }
  if (
    typeof challenge.successFeedback !== 'string' ||
    challenge.successFeedback.trim().length === 0
  ) {
    errors.push(`${context}: targetChallenge.successFeedback must be a non-empty string`);
  }
  if (
    challenge.tolerance !== undefined &&
    (typeof challenge.tolerance !== 'number' ||
      !Number.isFinite(challenge.tolerance) ||
      challenge.tolerance < 0)
  ) {
    errors.push(`${context}: targetChallenge.tolerance must be a finite number >= 0`);
  }
}

/**
 * Validates an `interactiveSim` (`quadraticExplorer`) tile configuration and bounds.
 */
export function validateQuadraticExplorerData(
  data: InteractiveQuadraticExplorerData | null | undefined,
  context = 'interactiveSim(quadraticExplorer)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (typeof data.prompt !== 'string' || data.prompt.trim().length === 0) {
    errors.push(`${context}: prompt must be a non-empty string`);
  }

  validateOptionalRange(errors, context, 'A', data.minA, data.maxA, data.stepA, [
    { name: 'initialA', value: data.initialA },
  ]);
  validateOptionalRange(errors, context, 'H', data.minH, data.maxH, data.stepH, [
    { name: 'initialH', value: data.initialH },
  ]);
  validateOptionalRange(errors, context, 'K', data.minK, data.maxK, data.stepK, [
    { name: 'initialK', value: data.initialK },
  ]);

  if (data.targetChallenge !== undefined) {
    const ch = data.targetChallenge as unknown as Record<string, unknown>;
    if (!ch || typeof ch !== 'object') {
      errors.push(`${context}: targetChallenge must be an object`);
    } else {
      validateTargetChallengeBase(errors, context, ch);
      for (const field of ['expectedA', 'expectedH', 'expectedK'] as const) {
        const val = ch[field];
        if (val !== undefined && (typeof val !== 'number' || !Number.isFinite(val))) {
          errors.push(`${context}: targetChallenge.${field} must be a finite number`);
        }
      }
    }
  }

  return errors;
}

export function isValidQuadraticExplorerData(
  data: InteractiveQuadraticExplorerData | null | undefined,
): boolean {
  return validateQuadraticExplorerData(data).length === 0;
}

/**
 * Validates an `interactiveSim` (`trigRightTriangle`) tile configuration and acute angle bounds.
 */
export function validateTrigTriangleData(
  data: InteractiveTrigTriangleData | null | undefined,
  context = 'interactiveSim(trigRightTriangle)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (typeof data.prompt !== 'string' || data.prompt.trim().length === 0) {
    errors.push(`${context}: prompt must be a non-empty string`);
  }

  if (
    typeof data.initialAngleDeg !== 'number' ||
    !Number.isFinite(data.initialAngleDeg) ||
    data.initialAngleDeg <= 0 ||
    data.initialAngleDeg >= 90
  ) {
    errors.push(`${context}: initialAngleDeg must be a finite acute angle strictly in (0, 90)`);
  }
  if (
    typeof data.initialAdjacent !== 'number' ||
    !Number.isFinite(data.initialAdjacent) ||
    data.initialAdjacent <= 0
  ) {
    errors.push(`${context}: initialAdjacent must be a finite number > 0`);
  }

  if (data.targetChallenge !== undefined) {
    const ch = data.targetChallenge as unknown as Record<string, unknown>;
    if (!ch || typeof ch !== 'object') {
      errors.push(`${context}: targetChallenge must be an object`);
    } else {
      validateTargetChallengeBase(errors, context, ch);
      if (
        ch.expectedAngleDeg !== undefined &&
        (typeof ch.expectedAngleDeg !== 'number' ||
          !Number.isFinite(ch.expectedAngleDeg) ||
          ch.expectedAngleDeg <= 0 ||
          ch.expectedAngleDeg >= 90)
      ) {
        errors.push(`${context}: targetChallenge.expectedAngleDeg must be strictly in (0, 90)`);
      }
      if (
        ch.expectedSin !== undefined &&
        (typeof ch.expectedSin !== 'number' ||
          !Number.isFinite(ch.expectedSin) ||
          ch.expectedSin <= 0 ||
          ch.expectedSin >= 1)
      ) {
        errors.push(`${context}: targetChallenge.expectedSin must be strictly in (0, 1)`);
      }
      if (
        ch.expectedTan !== undefined &&
        (typeof ch.expectedTan !== 'number' ||
          !Number.isFinite(ch.expectedTan) ||
          ch.expectedTan <= 0)
      ) {
        errors.push(`${context}: targetChallenge.expectedTan must be a finite number > 0`);
      }
    }
  }

  return errors;
}

export function isValidTrigTriangleData(
  data: InteractiveTrigTriangleData | null | undefined,
): boolean {
  return validateTrigTriangleData(data).length === 0;
}

/**
 * Validates an `interactiveSim` (`lineSlopeExplorer`) tile configuration and slider ranges.
 */
export function validateLineSlopeData(
  data: InteractiveLineSlopeData | null | undefined,
  context = 'interactiveSim(lineSlopeExplorer)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (typeof data.prompt !== 'string' || data.prompt.trim().length === 0) {
    errors.push(`${context}: prompt must be a non-empty string`);
  }

  validateOptionalRange(errors, context, 'M', data.minM, data.maxM, data.stepM, [
    { name: 'initialM1', value: data.initialM1, required: true },
    { name: 'initialM2', value: data.initialM2, required: true },
  ]);
  validateOptionalRange(errors, context, 'C', data.minC, data.maxC, data.stepC, [
    { name: 'initialC1', value: data.initialC1, required: true },
    { name: 'initialC2', value: data.initialC2, required: true },
  ]);

  if (data.targetChallenge !== undefined) {
    const ch = data.targetChallenge as unknown as Record<string, unknown>;
    if (!ch || typeof ch !== 'object') {
      errors.push(`${context}: targetChallenge must be an object`);
    } else {
      validateTargetChallengeBase(errors, context, ch);
      if (
        ch.relation !== undefined &&
        ch.relation !== 'parallel' &&
        ch.relation !== 'perpendicular'
      ) {
        errors.push(`${context}: targetChallenge.relation must be "parallel" or "perpendicular"`);
      }
      for (const field of ['expectedM2', 'expectedC2'] as const) {
        const val = ch[field];
        if (val !== undefined && (typeof val !== 'number' || !Number.isFinite(val))) {
          errors.push(`${context}: targetChallenge.${field} must be a finite number`);
        }
      }
    }
  }

  return errors;
}

export function isValidLineSlopeData(
  data: InteractiveLineSlopeData | null | undefined,
): boolean {
  return validateLineSlopeData(data).length === 0;
}

/**
 * Validates an `interactiveSim` (`dispersionLab`) tile dataset mode and initial dataset.
 */
export function validateDispersionLabData(
  data: InteractiveDispersionLabData | null | undefined,
  context = 'interactiveSim(dispersionLab)',
): string[] {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return [`${context}: missing tile data`];
  }
  if (typeof data.prompt !== 'string' || data.prompt.trim().length === 0) {
    errors.push(`${context}: prompt must be a non-empty string`);
  }

  if (data.datasetMode === 'raw') {
    if (!Array.isArray(data.initialRaw) || data.initialRaw.length === 0) {
      errors.push(`${context}: raw mode requires a non-empty initialRaw array`);
    } else if (data.initialRaw.some((v) => typeof v !== 'number' || !Number.isFinite(v))) {
      errors.push(`${context}: initialRaw must contain only finite numbers`);
    }
  } else if (data.datasetMode === 'discrete') {
    if (!Array.isArray(data.initialDiscrete) || data.initialDiscrete.length === 0) {
      errors.push(`${context}: discrete mode requires a non-empty initialDiscrete array`);
    } else {
      let totalFreq = 0;
      for (let i = 0; i < data.initialDiscrete.length; i += 1) {
        const entry = data.initialDiscrete[i];
        if (
          !entry ||
          typeof entry.value !== 'number' ||
          !Number.isFinite(entry.value) ||
          typeof entry.freq !== 'number' ||
          !Number.isFinite(entry.freq) ||
          !Number.isInteger(entry.freq) ||
          entry.freq < 0
        ) {
          errors.push(
            `${context}: initialDiscrete[${i}] requires a finite value and non-negative integer freq`,
          );
        } else {
          totalFreq += entry.freq;
        }
      }
      if (totalFreq <= 0) {
        errors.push(`${context}: initialDiscrete total frequency must be > 0`);
      }
    }
  } else if (data.datasetMode === 'grouped') {
    if (!Array.isArray(data.initialGrouped) || data.initialGrouped.length === 0) {
      errors.push(`${context}: grouped mode requires a non-empty initialGrouped array`);
    } else {
      let totalFreq = 0;
      for (let i = 0; i < data.initialGrouped.length; i += 1) {
        const group = data.initialGrouped[i];
        if (
          !group ||
          typeof group.lower !== 'number' ||
          !Number.isFinite(group.lower) ||
          typeof group.upper !== 'number' ||
          !Number.isFinite(group.upper) ||
          typeof group.freq !== 'number' ||
          !Number.isFinite(group.freq) ||
          !Number.isInteger(group.freq) ||
          group.freq < 0
        ) {
          errors.push(
            `${context}: initialGrouped[${i}] requires finite lower, upper, and non-negative integer freq`,
          );
        } else {
          if (group.upper <= group.lower) {
            errors.push(
              `${context}: initialGrouped[${i}] upper (${group.upper}) must be > lower (${group.lower})`,
            );
          }
          totalFreq += group.freq;
        }
      }
      if (totalFreq <= 0) {
        errors.push(`${context}: initialGrouped total frequency must be > 0`);
      }
    }
  } else {
    errors.push(`${context}: invalid datasetMode "${String(data.datasetMode)}"`);
  }

  if (data.targetChallenge !== undefined) {
    const ch = data.targetChallenge as unknown as Record<string, unknown>;
    if (!ch || typeof ch !== 'object') {
      errors.push(`${context}: targetChallenge must be an object`);
    } else {
      validateTargetChallengeBase(errors, context, ch);
      if (
        ch.expectedMean !== undefined &&
        (typeof ch.expectedMean !== 'number' || !Number.isFinite(ch.expectedMean))
      ) {
        errors.push(`${context}: targetChallenge.expectedMean must be a finite number`);
      }
      if (
        ch.expectedStdDev !== undefined &&
        (typeof ch.expectedStdDev !== 'number' ||
          !Number.isFinite(ch.expectedStdDev) ||
          ch.expectedStdDev < 0)
      ) {
        errors.push(`${context}: targetChallenge.expectedStdDev must be a finite number >= 0`);
      }
    }
  }

  return errors;
}

export function isValidDispersionLabData(
  data: InteractiveDispersionLabData | null | undefined,
): boolean {
  return validateDispersionLabData(data).length === 0;
}

/**
 * Validates authored LessonTile structural invariants prior to rendering or progress tracking.
 */
export function validateLessonTile(tile: LessonTile, contextPrefix = ''): string[] {
  const ctx = contextPrefix ? `${contextPrefix} -> tile ${tile?.id ?? '?'}` : `tile ${tile?.id ?? '?'}`;
  if (!tile || typeof tile !== 'object') {
    return [`${ctx}: invalid tile object`];
  }

  if (tile.type === 'codeView') {
    const rawTile = tile as { trackProgress?: unknown };
    if (rawTile.trackProgress !== undefined) {
      return [`${ctx} (codeView): display-only codeView tiles cannot override trackProgress`];
    }
    return [];
  }

  if (tile.type === 'workedExample') {
    const errors: string[] = [];
    const rawTile = tile as { trackProgress?: unknown };
    if (rawTile.trackProgress !== undefined) {
      errors.push(
        `${ctx} (workedExample): display-only workedExample tiles cannot override trackProgress`,
      );
    }
    errors.push(...validateWorkedExampleData(tile.data, `${ctx} (workedExample)`));
    return errors;
  }

  if (tile.type === 'orderFlowBuilder') {
    return validateOrderFlowData(tile.data, `${ctx} (orderFlowBuilder)`);
  }

  if (tile.type === 'spotBug') {
    return validateSpotBugData(tile.data, `${ctx} (spotBug)`);
  }

  if (tile.type === 'interactiveSim') {
    if (!tile.data || typeof tile.data !== 'object') {
      return [`${ctx} (interactiveSim): missing data`];
    }
    if (tile.data.mode === 'trapDetector') {
      return validateTrapDetectorData(tile.data, `${ctx} (trapDetector)`);
    }
    if (tile.data.mode === 'gansArena') {
      return validateGansArenaData(tile.data, `${ctx} (gansArena)`);
    }
    if (tile.data.mode === 'quadraticExplorer') {
      return validateQuadraticExplorerData(tile.data, `${ctx} (quadraticExplorer)`);
    }
    if (tile.data.mode === 'trigRightTriangle') {
      return validateTrigTriangleData(tile.data, `${ctx} (trigRightTriangle)`);
    }
    if (tile.data.mode === 'lineSlopeExplorer') {
      return validateLineSlopeData(tile.data, `${ctx} (lineSlopeExplorer)`);
    }
    if (tile.data.mode === 'dispersionLab') {
      return validateDispersionLabData(tile.data, `${ctx} (dispersionLab)`);
    }
  }

  return [];
}

export function isValidLessonTile(tile: LessonTile): boolean {
  return validateLessonTile(tile).length === 0;
}

/**
 * Validates all tiles inside a LessonSection before inclusion in authored content.
 */
export function validateLessonSection(section: LessonSection, contextPrefix = ''): string[] {
  const ctx = contextPrefix
    ? `${contextPrefix} -> section ${section.id}`
    : `section ${section.id}`;
  const errors: string[] = [];
  for (const tile of section.tiles) {
    errors.push(...validateLessonTile(tile, ctx));
  }
  return errors;
}

/**
 * Asserts that a LessonSection contains no invalid/malformed tiles before returning it.
 */
export function assertValidLessonSection(section: LessonSection): LessonSection {
  const errors = validateLessonSection(section);
  if (errors.length > 0) {
    throw new Error(`Invalid lesson section (${section.id}):\n- ${errors.join('\n- ')}`);
  }
  return section;
}

/**
 * Validates every tile across all units, lessons, and sections in a CoursePack.
 */
export function validateCoursePack(pack: CoursePack): string[] {
  const errors: string[] = [];
  for (const unit of pack.units) {
    for (const lesson of unit.lessons) {
      const lessonCtx = `${pack.courseId} -> ${unit.id} -> ${lesson.id}`;
      for (const section of lesson.sections) {
        errors.push(...validateLessonSection(section, lessonCtx));
      }
    }
  }
  return errors;
}

/**
 * Asserts that a CoursePack satisfies all tile structural validation rules.
 */
export function assertValidCoursePack(pack: CoursePack): CoursePack {
  const errors = validateCoursePack(pack);
  if (errors.length > 0) {
    throw new Error(`Invalid course pack (${pack.courseId}):\n- ${errors.join('\n- ')}`);
  }
  return pack;
}
