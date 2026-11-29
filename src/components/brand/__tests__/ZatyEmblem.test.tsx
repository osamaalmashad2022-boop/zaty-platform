import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ZatyEmblem } from '../ZatyEmblem';

describe('ZatyEmblem unique SVG defs IDs', () => {
  afterEach(() => {
    cleanup();
  });

  it('scopes <defs> IDs and url(#...) references uniquely per instance when rendered multiple times', () => {
    const { container } = render(
      <div>
        <ZatyEmblem size={40} />
        <ZatyEmblem size={64} withSparkAnimation />
      </div>,
    );

    const svgs = Array.from(container.querySelectorAll('svg'));
    expect(svgs).toHaveLength(2);

    const allDefsIds: string[] = [];
    for (const svg of svgs) {
      const defEls = Array.from(svg.querySelectorAll('defs [id]'));
      const svgIds = defEls.map((el) => el.getAttribute('id')!);
      expect(svgIds).toHaveLength(5);
      allDefsIds.push(...svgIds);

      const serialized = svg.innerHTML;
      const urlMatches = Array.from(serialized.matchAll(/url\(#([^)]+)\)/g)).map((m) => m[1]);
      expect(urlMatches.length).toBeGreaterThanOrEqual(5);
      for (const refId of urlMatches) {
        expect(svgIds).toContain(refId);
      }
    }

    expect(new Set(allDefsIds).size).toBe(allDefsIds.length);
  });
});
