import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { resolveMediaUrl } from '../media';

describe('storage/media resolveMediaUrl and offline assets', () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_MEDIA_BASE_URL;
  });

  it('resolves relative paths to /media/ locally and preserves absolute or /media/ paths', () => {
    expect(resolveMediaUrl('video-1-1.mp4')).toBe('/media/video-1-1.mp4');
    expect(resolveMediaUrl('/media/robot-puzzle.png')).toBe('/media/robot-puzzle.png');
    expect(resolveMediaUrl('https://cdn.example.com/a.mp4')).toBe('https://cdn.example.com/a.mp4');
  });

  it('uses NEXT_PUBLIC_MEDIA_BASE_URL when configured for R2', () => {
    process.env.NEXT_PUBLIC_MEDIA_BASE_URL = 'https://media.ict-prep3.example/';
    expect(resolveMediaUrl('prep3/term1/video-1-1.mp4')).toBe(
      'https://media.ict-prep3.example/prep3/term1/video-1-1.mp4',
    );
    expect(resolveMediaUrl('/media/robot-path.png')).toBe(
      'https://media.ict-prep3.example/robot-path.png',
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

    expect(resolveMediaUrl('/media/video\u0000.mp4')).toBe('');
    expect(resolveMediaUrl('https://cdn.example.com/a\n.mp4')).toBe('');
    expect(resolveMediaUrl('\tjavascript:alert(1)')).toBe('');
    expect(resolveMediaUrl('/media/file\u007F.png')).toBe('');

    expect(resolveMediaUrl('//evil.example/payload.png')).toBe('');
    expect(resolveMediaUrl('  //evil.example/payload.png  ')).toBe('');
    expect(resolveMediaUrl('/\\evil.example/payload.png')).toBe('');

    process.env.NEXT_PUBLIC_MEDIA_BASE_URL = 'https://media.ict-prep3.example/';
    expect(resolveMediaUrl('//evil.example/payload.png')).toBe('');
  });

  it('has all required media files in public/media/ and Skulpt bundles in public/vendor/skulpt/', () => {
    const requiredMedia = [
      'video-1-1.mp4',
      'caption-1-1.vtt',
      'robot-puzzle.png',
      'robot-path.png',
      'robot-shield.png',
    ];
    for (const file of requiredMedia) {
      const fullPath = path.resolve(process.cwd(), 'public/media', file);
      expect(fs.existsSync(fullPath), `Missing public/media/${file}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(0);
    }

    const skulptMin = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js');
    const skulptStdlib = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt-stdlib.js');
    expect(fs.existsSync(skulptMin)).toBe(true);
    expect(fs.existsSync(skulptStdlib)).toBe(true);
    expect(fs.statSync(skulptMin).size).toBeGreaterThan(100_000);
    expect(fs.statSync(skulptStdlib).size).toBeGreaterThan(100_000);
  });
});
