import { describe, expect, it } from 'vitest';
import { shuffleOptionsDeterministically } from '../shuffle';

describe('shuffleOptionsDeterministically', () => {
  it('returns an empty array for empty input', () => {
    const input: string[] = [];
    const result = shuffleOptionsDeterministically('q-empty', input);
    expect(result).toEqual([]);
    expect(result).not.toBe(input);
  });

  it('returns a single-element copy for length-1 input without mutating', () => {
    const input = [{ id: 'only', text: 'وحيد' }];
    const result = shuffleOptionsDeterministically('q-one', input);
    expect(result).toEqual([{ id: 'only', text: 'وحيد' }]);
    expect(result).not.toBe(input);
    expect(result[0]).toBe(input[0]);
  });

  it('produces identical deterministic order for identical seeds', () => {
    const items = ['alpha', 'beta', 'gamma', 'delta', 'epsilon'];
    const first = shuffleOptionsDeterministically('item-seed-42', items);
    const second = shuffleOptionsDeterministically('item-seed-42', items);
    const third = shuffleOptionsDeterministically('item-seed-42', items);

    expect(first).toEqual(second);
    expect(second).toEqual(third);
    expect([...first].sort()).toEqual([...items].sort());
  });

  it('handles empty string seeds deterministically and preserves all elements', () => {
    const items = ['a', 'b', 'c', 'd'];
    const run1 = shuffleOptionsDeterministically('', items);
    const run2 = shuffleOptionsDeterministically('', items);

    expect(run1).toEqual(run2);
    expect(run1).toHaveLength(items.length);
    expect([...run1].sort()).toEqual([...items].sort());
  });

  it('never mutates the input array or item properties', () => {
    const input = [
      { id: '1', label: 'أ' },
      { id: '2', label: 'ب' },
      { id: '3', label: 'ج' },
      { id: '4', label: 'د' },
    ];
    const snapshot = input.map((item) => ({ ...item }));

    const shuffled = shuffleOptionsDeterministically('non-mutate-seed', input);

    expect(input).toEqual(snapshot);
    expect(shuffled).not.toBe(input);
    expect(shuffled.map((x) => x.id).sort()).toEqual(['1', '2', '3', '4']);
  });

  it('produces distinct orders for distinct seeds on 4+ items', () => {
    const items = [
      { id: 'o1', text: '١' },
      { id: 'o2', text: '٢' },
      { id: 'o3', text: '٣' },
      { id: 'o4', text: '٤' },
    ];

    const seeds = ['seed-a', 'seed-b', 'seed-c', 'seed-d', 'seed-e', 'seed-f'];
    const serializedOrders = seeds.map((seed) =>
      shuffleOptionsDeterministically(seed, items)
        .map((o) => o.id)
        .join(','),
    );

    expect(new Set(serializedOrders).size).toBeGreaterThanOrEqual(4);
    expect(serializedOrders[0]).not.toBe(serializedOrders[1]);
  });
});
