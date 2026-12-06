#!/usr/bin/env node
/**
 * Idempotent Cloudflare R2 Media Uploader & CORS Policy Helper for Zaty Phase 1.
 *
 * Uploads `public/media/science/u1/**` (or `--dir=<path>`) to Cloudflare R2 under
 * key prefix `science/u1/...` matching `resolveMediaUrl('science/u1/...')`.
 *
 * Modes:
 *   - S3-compatible API (`R2_ACCOUNT_ID`, `R2_BUCKET_NAME`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`)
 *     Includes ETag/Content-Length idempotency check (HEAD before PUT) and `--apply-cors`.
 *   - Wrangler CLI fallback (`R2_BUCKET_NAME` + authenticated `wrangler` session)
 *   - `--dry-run` (default-safe preview without network calls or credentials)
 *
 * Usage:
 *   node scripts/upload-r2-media.mjs --dry-run
 *   node scripts/upload-r2-media.mjs --apply-cors
 *   node scripts/upload-r2-media.mjs --mode=wrangler
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_MEDIA_ROOT = path.join(REPO_ROOT, 'public', 'media');
const DEFAULT_TARGET_DIR = path.join(DEFAULT_MEDIA_ROOT, 'science', 'u1');

const CACHE_CONTROL = 'public, max-age=31536000, immutable';

const MIME_MAP = new Map([
  ['.mp3', 'audio/mpeg'],
  ['.vtt', 'text/vtt; charset=utf-8'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.svg', 'image/svg+xml'],
  ['.mp4', 'video/mp4'],
]);

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    force: false,
    applyCors: false,
    printCors: false,
    mode: 'auto',
    dir: DEFAULT_TARGET_DIR,
    bucket: process.env.R2_BUCKET_NAME?.trim() || 'zaty-media',
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--force') opts.force = true;
    else if (arg === '--apply-cors') opts.applyCors = true;
    else if (arg === '--print-cors') opts.printCors = true;
    else if (arg.startsWith('--mode=')) opts.mode = arg.slice('--mode='.length).trim();
    else if (arg.startsWith('--dir=')) opts.dir = path.resolve(REPO_ROOT, arg.slice('--dir='.length).trim());
    else if (arg.startsWith('--bucket=')) opts.bucket = arg.slice('--bucket='.length).trim();
    else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: node scripts/upload-r2-media.mjs [options]
  --dry-run          Print planned uploads, headers, and CORS policy without uploading
  --force            Upload even if remote ETag matches local MD5
  --apply-cors       Apply R2 CORS policy (supports Range 206 audio streaming)
  --print-cors       Print R2 CORS JSON policy and exit
  --mode=auto|s3|wrangler  Upload transport (default: auto)
  --dir=<path>       Source directory (default: public/media/science/u1)
  --bucket=<name>    R2 bucket name (default: R2_BUCKET_NAME or zaty-media)`);
      process.exit(0);
    }
  }
  return opts;
}

function getCorsPolicyObject() {
  const rawOrigins = process.env.R2_ALLOWED_ORIGINS?.trim();
  const allowedOrigins = rawOrigins
    ? rawOrigins
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : ['*'];

  return [
    {
      AllowedOrigins: allowedOrigins,
      AllowedMethods: ['GET', 'HEAD'],
      AllowedHeaders: ['Range', 'If-None-Match', 'If-Modified-Since', 'Content-Type'],
      ExposeHeaders: ['Accept-Ranges', 'Content-Range', 'Content-Length', 'ETag', 'Content-Type'],
      MaxAgeSeconds: 86400,
    },
  ];
}

function buildS3CorsXml(rules) {
  const rulesXml = rules
    .map((r) => {
      const origins = r.AllowedOrigins.map((o) => `<AllowedOrigin>${escapeXml(o)}</AllowedOrigin>`).join('');
      const methods = r.AllowedMethods.map((m) => `<AllowedMethod>${escapeXml(m)}</AllowedMethod>`).join('');
      const headers = r.AllowedHeaders.map((h) => `<AllowedHeader>${escapeXml(h)}</AllowedHeader>`).join('');
      const expose = r.ExposeHeaders.map((h) => `<ExposeHeader>${escapeXml(h)}</ExposeHeader>`).join('');
      return `<CORSRule>${origins}${methods}${headers}${expose}<MaxAgeSeconds>${r.MaxAgeSeconds}</MaxAgeSeconds></CORSRule>`;
    })
    .join('');
  return `<CORSConfiguration>${rulesXml}</CORSConfiguration>`;
}

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (MIME_MAP.has(ext)) {
        results.push(full);
      }
    }
  }
  return results.sort();
}

function toObjectKey(filePath) {
  const rel = path.relative(DEFAULT_MEDIA_ROOT, filePath).split(path.sep).join('/');
  return rel.replace(/^\/+/, '');
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_MAP.get(ext) || 'application/octet-stream';
}

function sha256Hex(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function md5Hex(data) {
  return crypto.createHash('md5').update(data).digest('hex');
}

function hmacSha256(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest();
}

function encodeRfc3986Path(pathStr) {
  return pathStr
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

async function s3Request({
  method,
  accountId,
  bucket,
  accessKeyId,
  secretAccessKey,
  objectKey = '',
  query = '',
  headers = {},
  body = null,
}) {
  const host = `${accountId}.r2.cloudflarestorage.com`;
  const region = 'auto';
  const service = 's3';
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);

  const canonicalPath = objectKey
    ? `/${encodeRfc3986Path(bucket)}/${encodeRfc3986Path(objectKey)}`
    : `/${encodeRfc3986Path(bucket)}`;

  const payloadHash = body === null ? sha256Hex('') : sha256Hex(body);

  const signedHeadersMap = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  for (const [k, v] of Object.entries(headers)) {
    if (v !== undefined && v !== null) {
      signedHeadersMap[k.toLowerCase()] = String(v).trim();
    }
  }

  const sortedKeys = Object.keys(signedHeadersMap).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${signedHeadersMap[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    method,
    canonicalPath,
    query,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const url = `https://${host}${canonicalPath}${query ? `?${query}` : ''}`;
  const requestHeaders = { ...signedHeadersMap, Authorization: authorization };
  delete requestHeaders.host;

  return fetch(url, {
    method,
    headers: requestHeaders,
    body: body === null ? undefined : body,
  });
}

function hasS3Creds() {
  return Boolean(
    process.env.R2_ACCOUNT_ID?.trim() &&
      process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim(),
  );
}

function uploadViaWrangler(bucket, objectKey, filePath, contentType) {
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const res = spawnSync(
    npxCmd,
    [
      'wrangler',
      'r2',
      'object',
      'put',
      `${bucket}/${objectKey}`,
      '--file',
      filePath,
      '--content-type',
      contentType,
      '--cache-control',
      CACHE_CONTROL,
      '--remote',
    ],
    { cwd: REPO_ROOT, stdio: 'inherit' },
  );
  if (res.status !== 0) {
    throw new Error(`wrangler r2 object put failed for ${objectKey} (exit ${res.status})`);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const corsPolicy = getCorsPolicyObject();

  if (opts.printCors) {
    console.log(JSON.stringify(corsPolicy, null, 2));
    return;
  }

  const files = collectFiles(opts.dir);
  if (files.length === 0) {
    console.error(`No media files found in ${opts.dir}`);
    process.exit(1);
  }

  let transport = opts.mode;
  if (transport === 'auto') {
    transport = hasS3Creds() ? 's3' : 'wrangler';
  }

  console.log(`Zaty R2 Media Sync (${opts.dryRun ? 'DRY RUN' : transport.toUpperCase()})`);
  console.log(`Bucket: ${opts.bucket}`);
  console.log(`Files:  ${files.length} from ${path.relative(REPO_ROOT, opts.dir)}`);

  if (opts.dryRun) {
    for (const filePath of files) {
      const key = toObjectKey(filePath);
      const stat = fs.statSync(filePath);
      const contentType = getContentType(filePath);
      console.log(
        `  [dry-run] PUT ${opts.bucket}/${key} (${stat.size} B) | Content-Type: ${contentType} | Cache-Control: ${CACHE_CONTROL}`,
      );
    }
    console.log('\nCORS Policy (R2 Range 206 + Offline Cache Ready):');
    console.log(JSON.stringify(corsPolicy, null, 2));
    return;
  }

  if (transport === 's3') {
    if (!hasS3Creds()) {
      console.error(
        'Missing R2 S3 credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY). Run with --dry-run or --mode=wrangler.',
      );
      process.exit(1);
    }

    const accountId = process.env.R2_ACCOUNT_ID.trim();
    const accessKeyId = process.env.R2_ACCESS_KEY_ID.trim();
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY.trim();

    let uploaded = 0;
    let skipped = 0;

    for (const filePath of files) {
      const key = toObjectKey(filePath);
      const buf = fs.readFileSync(filePath);
      const localMd5 = md5Hex(buf);
      const contentType = getContentType(filePath);

      if (!opts.force) {
        const headRes = await s3Request({
          method: 'HEAD',
          accountId,
          bucket: opts.bucket,
          accessKeyId,
          secretAccessKey,
          objectKey: key,
        });
        if (headRes.ok) {
          const remoteEtag = (headRes.headers.get('etag') || '').replace(/"/g, '');
          const remoteLen = Number(headRes.headers.get('content-length') || -1);
          if (remoteEtag === localMd5 && remoteLen === buf.length) {
            console.log(`  [skip] ${key} (unchanged, ${buf.length} B)`);
            skipped += 1;
            continue;
          }
        }
      }

      const putRes = await s3Request({
        method: 'PUT',
        accountId,
        bucket: opts.bucket,
        accessKeyId,
        secretAccessKey,
        objectKey: key,
        headers: {
          'content-type': contentType,
          'cache-control': CACHE_CONTROL,
        },
        body: buf,
      });

      if (!putRes.ok) {
        const errText = await putRes.text();
        throw new Error(`Failed to upload ${key}: HTTP ${putRes.status} ${errText}`);
      }
      console.log(`  [put]  ${key} (${buf.length} B, ${contentType})`);
      uploaded += 1;
    }

    if (opts.applyCors) {
      const corsXml = buildS3CorsXml(corsPolicy);
      const corsMd5 = crypto.createHash('md5').update(corsXml).digest('base64');
      const corsRes = await s3Request({
        method: 'PUT',
        accountId,
        bucket: opts.bucket,
        query: 'cors=',
        accessKeyId,
        secretAccessKey,
        headers: {
          'content-type': 'application/xml',
          'content-md5': corsMd5,
        },
        body: corsXml,
      });
      if (!corsRes.ok) {
        const errText = await corsRes.text();
        throw new Error(`Failed to apply R2 CORS policy: HTTP ${corsRes.status} ${errText}`);
      }
      console.log(`  [cors] Applied CORS policy to bucket ${opts.bucket}`);
    }

    console.log(`Done. Uploaded: ${uploaded}, Skipped: ${skipped}`);
    return;
  }

  if (transport === 'wrangler') {
    for (const filePath of files) {
      const key = toObjectKey(filePath);
      const contentType = getContentType(filePath);
      uploadViaWrangler(opts.bucket, key, filePath, contentType);
    }
    if (opts.applyCors) {
      console.log('\nApply this CORS JSON via Cloudflare Dashboard -> R2 -> Bucket Settings -> CORS Policy:');
      console.log(JSON.stringify(corsPolicy, null, 2));
    }
    return;
  }

  console.error(`Unknown mode: ${transport}`);
  process.exit(1);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
