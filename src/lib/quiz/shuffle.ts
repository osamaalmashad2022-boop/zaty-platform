/**
 * Deterministic, SSR-hydration-safe option shuffling seeded by item ID.
 * Uses FNV-1a 32-bit hashing + Mulberry32 PRNG + Fisher-Yates shuffle.
 */

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a new deterministically shuffled copy of `options` for a given `itemId`.
 * Never mutates the input array. Identical on SSR and client hydration.
 */
export function shuffleOptionsDeterministically<T>(
  itemId: string,
  options: readonly T[],
): T[] {
  const copy = [...options];
  if (copy.length <= 1) {
    return copy;
  }

  const rand = createMulberry32(fnv1a32(itemId));
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
