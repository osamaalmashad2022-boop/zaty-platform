const ALLOWED_DATA_MEDIA_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'image/avif',
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
  'audio/ogg',
  'audio/webm',
  'audio/aac',
  'audio/mp4',
  'audio/flac',
]);

function isValidBase64Payload(payload: string): boolean {
  if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(payload)) {
    return false;
  }
  const padMatch = /=+$/.exec(payload);
  const padLen = padMatch ? padMatch[0].length : 0;
  const dataLen = payload.length - padLen;
  if (dataLen === 0 || dataLen % 4 === 1) {
    return false;
  }
  if (padLen > 0 && payload.length % 4 !== 0) {
    return false;
  }
  return true;
}

function isSafeDataMediaUrl(url: string): boolean {
  if (!/^data:/i.test(url)) return false;
  const commaIdx = url.indexOf(',');
  if (commaIdx <= 5) return false;

  const payload = url.slice(commaIdx + 1).trim();
  if (!payload) return false;

  const meta = url.slice(5, commaIdx);
  const parts = meta
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length === 0) return false;

  const mime = parts[0].toLowerCase();
  if (!ALLOWED_DATA_MEDIA_MIMES.has(mime)) {
    return false;
  }

  let isBase64 = false;
  for (let i = 1; i < parts.length; i += 1) {
    const param = parts[i];
    if (param.toLowerCase() === 'base64') {
      if (i !== parts.length - 1) return false;
      isBase64 = true;
      continue;
    }
    if (!/^[a-z0-9.+-]+=[a-z0-9.+,_-]+$/i.test(param)) {
      return false;
    }
  }

  if (isBase64 && !isValidBase64Payload(payload)) {
    return false;
  }

  return true;
}

function readMediaBaseUrl(): string {
  try {
    // Do NOT guard `process.env.NEXT_PUBLIC_*` with `typeof process !== 'undefined'`:
    // Next.js / Vite inline the literal string in browser bundles where `process` is undefined.
    return process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim() ?? '';
  } catch {
    return '';
  }
}

/**
 * Resolves relative curriculum media paths to local `/media/...` in v1 offline mode
 * or a configured Cloudflare R2 base URL (`NEXT_PUBLIC_MEDIA_BASE_URL`).
 */
export function resolveMediaUrl(assetPath: string): string {
  if (typeof assetPath !== 'string') return '';
  if (/[\u0000-\u001F\u007F]/.test(assetPath)) return '';

  const trimmed = assetPath.trim();
  if (!trimmed) return '';

  if (/^(javascript|vbscript):/i.test(trimmed)) {
    return '';
  }

  if (/^data:/i.test(trimmed)) {
    return isSafeDataMediaUrl(trimmed) ? trimmed : '';
  }

  if (/^(https?:\/\/|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  if (/^[/\\]{2}/.test(trimmed)) {
    return '';
  }

  const baseUrl = readMediaBaseUrl();

  if (baseUrl) {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    const cleanRel = trimmed.replace(/^\/?media\//, '').replace(/^\/+/, '');
    return `${cleanBase}/${cleanRel}`;
  }

  if (trimmed.startsWith('/media/')) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  return `/media/${trimmed.replace(/^\.?\//, '')}`;
}
