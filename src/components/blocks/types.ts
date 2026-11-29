import type { BlockType } from '@/types/curriculum';
import { resolveMediaUrl } from '@/lib/storage/media';

export interface BlockAttemptPayload {
  isCorrect: boolean;
  attemptNumber: number;
  errorKind?: string;
  isUngraded?: boolean;
}

export interface BlockInteractionProps {
  blockId?: string;
  onAttempt?: (payload: BlockAttemptPayload) => void;
  onComplete?: (isCorrect: boolean) => void;
  onInteract?: () => void;
  className?: string;
}

export function resolveMediaSrc(src: string): string {
  return resolveMediaUrl(src);
}

export function formatDurationMinutes(minutes: number): string {
  if (minutes <= 1) return 'دقيقة واحدة';
  if (minutes === 2) return 'دقيقتان';
  if (minutes <= 10) return `${minutes} دقائق`;
  return `${minutes} دقيقة`;
}

export function formatSecondsClock(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface RadioKeyEventLike {
  key: string;
  preventDefault: () => void;
}

/**
 * Returns roving tabIndex (0 for the selected option, or first option when unselected)
 * so a custom radiogroup exposes a single Tab stop per WAI-ARIA Authoring Practices.
 */
export function getRovingRadioTabIndex(
  optionId: string,
  selectedOptionId: string | null | undefined,
  options: ReadonlyArray<{ id: string }>,
): 0 | -1 {
  const activeId =
    selectedOptionId && options.some((opt) => opt.id === selectedOptionId)
      ? selectedOptionId
      : options[0]?.id;
  return optionId === activeId ? 0 : -1;
}

/**
 * Handles ArrowDown/ArrowRight (next), ArrowUp/ArrowLeft (previous), Home, and End
 * navigation for vertical or RTL radiogroups by moving focus and updating selection.
 */
export function handleRadioGroupKeyDown(
  e: RadioKeyEventLike,
  idx: number,
  options: ReadonlyArray<{ id: string }>,
  optionRefs: ReadonlyArray<HTMLButtonElement | null>,
  onSelect: (optionId: string) => void,
  disabled?: boolean,
): void {
  if (disabled || options.length === 0) return;

  let nextIdx: number | null = null;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    nextIdx = (idx + 1) % options.length;
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    nextIdx = (idx - 1 + options.length) % options.length;
  } else if (e.key === 'Home') {
    nextIdx = 0;
  } else if (e.key === 'End') {
    nextIdx = options.length - 1;
  }

  if (nextIdx === null) return;
  const target = options[nextIdx];
  if (!target) return;

  e.preventDefault();
  onSelect(target.id);
  optionRefs[nextIdx]?.focus();
}

export type SupportedBlockType = BlockType;
