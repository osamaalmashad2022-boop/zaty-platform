import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { resolveMediaUrl } from '../media';

const PHASE1_SCIENCE_MEDIA_FILES = [
  'cover-l1.png',
  'cover-l2.png',
  'cover-l3.png',
  'fig-mg-burning.png',
  'fig-sodium-water.png',
  'fig-combustion-triangle.png',
  'fig-lungs-comparison.png',
  'infographic-l1.png',
  'infographic-l2.png',
  'infographic-l3.png',
  'mindmap-l1.png',
  'mindmap-l2.png',
  'mindmap-l3.png',
  'summary-l1.mp3',
  'summary-l1.vtt',
  'summary-l2.mp3',
  'summary-l2.vtt',
  'summary-l3.mp3',
  'summary-l3.vtt',
  'video-l1.mp4',
  'video-l1.vtt',
  'video-l2.mp4',
  'video-l2.vtt',
  'video-l3.mp4',
  'video-l3.vtt',
];

describe('storage/media resolveMediaUrl and Phase 1 Science offline assets', () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  });

  it('resolves relative Phase 1 Science paths to /media/ locally and preserves absolute or /media/ paths', () => {
    expect(resolveMediaUrl('science/u1/cover-l1.png')).toBe('/media/science/u1/cover-l1.png');
    expect(resolveMediaUrl('science/u1/summary-l1.mp3')).toBe('/media/science/u1/summary-l1.mp3');
    expect(resolveMediaUrl('/media/science/u1/mindmap-l2.png')).toBe('/media/science/u1/mindmap-l2.png');
    expect(resolveMediaUrl('https://cdn.example.com/science/u1/summary-l1.mp3')).toBe(
      'https://cdn.example.com/science/u1/summary-l1.mp3',
    );
  });

  it('uses NEXT_PUBLIC_MEDIA_BASE_URL when configured for Cloudflare R2', () => {
    process.env.NEXT_PUBLIC_MEDIA_BASE_URL = 'https://media.zaty.example/';
    expect(resolveMediaUrl('science/u1/cover-l1.png')).toBe(
      'https://media.zaty.example/science/u1/cover-l1.png',
    );
    expect(resolveMediaUrl('/media/science/u1/summary-l2.mp3')).toBe(
      'https://media.zaty.example/science/u1/summary-l2.mp3',
    );
    expect(resolveMediaUrl('science/u1/summary-l3.vtt')).toBe(
      'https://media.zaty.example/science/u1/summary-l3.vtt',
    );
  });

  it('allows safe raster image/* and audio/* data: URLs while rejecting active/XSS data: and script schemes', () => {
    expect(resolveMediaUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(
      'data:image/png;base64,iVBORw0KGgo=',
    );
    expect(resolveMediaUrl('data:IMAGE/WEBP;base64,UklGRg==')).toBe(
      'data:IMAGE/WEBP;base64,UklGRg==',
    );
    expect(resolveMediaUrl('data:image/jpeg;base64,/9j/4AAQ')).toBe(
      'data:image/jpeg;base64,/9j/4AAQ',
    );
    expect(resolveMediaUrl('data:image/gif;base64,R0lGODlh')).toBe(
      'data:image/gif;base64,R0lGODlh',
    );
    expect(resolveMediaUrl('data:image/avif;base64,AAAA')).toBe(
      'data:image/avif;base64,AAAA',
    );
    expect(resolveMediaUrl('data:audio/mpeg;base64,SUQz')).toBe(
      'data:audio/mpeg;base64,SUQz',
    );
    expect(resolveMediaUrl('data:audio/ogg;codecs=opus;base64,T2dnUw==')).toBe(
      'data:audio/ogg;codecs=opus;base64,T2dnUw==',
    );
    expect(resolveMediaUrl('data:audio/wav;base64,UklGRg==')).toBe(
      'data:audio/wav;base64,UklGRg==',
    );

    expect(resolveMediaUrl('data:text/html,<script>alert(1)</script>')).toBe('');
    expect(resolveMediaUrl('data:image/svg+xml,<svg onload=alert(1)>')).toBe('');
    expect(
      resolveMediaUrl('data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+'),
    ).toBe('');
    expect(resolveMediaUrl('data:application/javascript,alert(1)')).toBe('');
    expect(resolveMediaUrl('data:text/javascript,alert(1)')).toBe('');
    expect(resolveMediaUrl('data:,plain-text')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,A')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,AA=')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,SGVsbG8')).toBe('data:image/png;base64,SGVsbG8');
    expect(resolveMediaUrl('data:image/png;base64,abc!@#')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,<script>')).toBe('');
    expect(resolveMediaUrl('javascript:alert(1)')).toBe('');
    expect(resolveMediaUrl('vbscript:msgbox(1)')).toBe('');
  });

  it('rejects non-string inputs, ASCII control characters, and protocol-relative URLs', () => {
    expect(resolveMediaUrl(null as unknown as string)).toBe('');
    expect(resolveMediaUrl(undefined as unknown as string)).toBe('');
    expect(resolveMediaUrl(123 as unknown as string)).toBe('');

    expect(resolveMediaUrl('/media/science/u1/summary\u0000.mp3')).toBe('');
    expect(resolveMediaUrl('https://cdn.example.com/a\n.mp3')).toBe('');
    expect(resolveMediaUrl('\tjavascript:alert(1)')).toBe('');
    expect(resolveMediaUrl('/media/file\u007F.png')).toBe('');

    expect(resolveMediaUrl('//evil.example/payload.png')).toBe('');
    expect(resolveMediaUrl('  //evil.example/payload.png  ')).toBe('');
    expect(resolveMediaUrl('/\\evil.example/payload.png')).toBe('');

    process.env.NEXT_PUBLIC_MEDIA_BASE_URL = 'https://media.zaty.example/';
    expect(resolveMediaUrl('//evil.example/payload.png')).toBe('');
  });

  it('has all 25 locked Phase 1 Science media files (< 25 MB each), removes legacy ICT root media, and preserves Skulpt & workers', () => {
    for (const file of PHASE1_SCIENCE_MEDIA_FILES) {
      const fullPath = path.resolve(process.cwd(), 'public/media/science/u1', file);
      expect(fs.existsSync(fullPath), `Missing public/media/science/u1/${file}`).toBe(true);
      const size = fs.statSync(fullPath).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(25 * 1024 * 1024);
    }

    // Only structured subject directories (arabic, english, ict, math, science, social) should live under public/media/
    const mediaRootEntries = fs.readdirSync(path.resolve(process.cwd(), 'public/media'));
    expect([...mediaRootEntries].sort()).toEqual(['arabic', 'english', 'ict', 'math', 'science', 'social']);

    // Arabic Units 1–3 contain all 42 production media files (< 25 MB each)
    const arabicFiles = [1, 2, 3].flatMap((u) => {
      const dir = path.resolve(process.cwd(), `public/media/arabic/u${u}`);
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const size = fs.statSync(path.join(dir, file)).size;
        expect(size).toBeGreaterThan(0);
        expect(size).toBeLessThan(25 * 1024 * 1024);
      }
      return files;
    });
    expect(arabicFiles).toHaveLength(42);

    // English Units 1–6 contain all 46 production media files (< 25 MB each)
    const englishFiles = [1, 2, 3, 4, 5, 6].flatMap((u) => {
      const dir = path.resolve(process.cwd(), `public/media/english/u${u}`);
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const size = fs.statSync(path.join(dir, file)).size;
        expect(size).toBeGreaterThan(0);
        expect(size).toBeLessThan(25 * 1024 * 1024);
      }
      return files;
    });
    expect(englishFiles).toHaveLength(46);

    // ICT Unit 1 contains all 45 production media files (< 25 MB each)
    const ictU1Dir = path.resolve(process.cwd(), 'public/media/ict/u1');
    const ictU1Files = fs.readdirSync(ictU1Dir);
    expect(ictU1Files).toHaveLength(45);
    expect(ictU1Files.filter((f) => f.endsWith('.png'))).toHaveLength(25);
    expect(ictU1Files.filter((f) => f.endsWith('.mp3'))).toHaveLength(5);
    expect(ictU1Files.filter((f) => f.endsWith('.mp4'))).toHaveLength(5);
    expect(ictU1Files.filter((f) => f.endsWith('.vtt'))).toHaveLength(10);
    for (const file of ictU1Files) {
      const size = fs.statSync(path.join(ictU1Dir, file)).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(25 * 1024 * 1024);
    }

    // ICT Unit 2 contains all 36 production media files (< 25 MB each)
    const ictU2Dir = path.resolve(process.cwd(), 'public/media/ict/u2');
    const ictU2Files = fs.readdirSync(ictU2Dir);
    expect(ictU2Files).toHaveLength(36);
    expect(ictU2Files.filter((f) => f.endsWith('.png'))).toHaveLength(20);
    expect(ictU2Files.filter((f) => f.endsWith('.mp3'))).toHaveLength(4);
    expect(ictU2Files.filter((f) => f.endsWith('.mp4'))).toHaveLength(4);
    expect(ictU2Files.filter((f) => f.endsWith('.vtt'))).toHaveLength(8);
    for (const file of ictU2Files) {
      const size = fs.statSync(path.join(ictU2Dir, file)).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(25 * 1024 * 1024);
    }

    // Skulpt & worker assets remain intact
    const skulptMin = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js');
    const skulptStdlib = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt-stdlib.js');
    const skulptWorker = path.resolve(process.cwd(), 'public/workers/skulpt-worker.js');
    expect(fs.existsSync(skulptMin)).toBe(true);
    expect(fs.existsSync(skulptStdlib)).toBe(true);
    expect(fs.existsSync(skulptWorker)).toBe(true);
    expect(fs.statSync(skulptMin).size).toBeGreaterThan(100_000);
    expect(fs.statSync(skulptStdlib).size).toBeGreaterThan(100_000);
  });
});
