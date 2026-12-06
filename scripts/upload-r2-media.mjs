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
 *   - Wrangler CLI (`R2_BUCKET_NAME` + `CLOUDFLARE_API_TOKEN` or `wrangler login`)
 *   - `--cors-only` (apply R2 CORS policy without re-uploading objects)
 *   - `--check-quota` (inspect current remote bucket usage against Cloudflare's 10 GB free tier)
 *   - `--dry-run` (default-safe preview without network calls or credentials)
 *
 * Quota safety:
 *   Refuses uploads that would push projected storage above `DEFAULT_SAFE_QUOTA_BYTES` (8.5 GB,
 *   leaving 1.5 GB safety margin below Cloudflare's 10 GB/month free storage cap).
 *
 * Usage:
 *   node scripts/upload-r2-media.mjs --dry-run
 *   node scripts/upload-r2-media.mjs --check-quota
 *   node scripts/upload-r2-media.mjs --mode=wrangler --cors-only
 *   node scripts/upload-r2-media.mjs --mode=wrangler --apply-cors
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_MEDIA_ROOT = path.join(REPO_ROOT, 'public', 'media');
const DEFAULT_TARGET_DIR = path.join(DEFAULT_MEDIA_ROOT, 'science', 'u1');

const CACHE_CONTROL = 'public, max-age=31536000, immutable';
const R2_FREE_TIER_BYTES = 10_000_000_000; // 10 GB/month Cloudflare R2 free storage
const DEFAULT_SAFE_QUOTA_BYTES = 8_500_000_000; // 8.5 GB safety guard (1.5 GB margin)
const R2_FREE_CLASS_A_LIMIT = 1_000_000; // 1 million/month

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
    forceQuota: false,
    checkQuota: false,
    applyCors: false,
    corsOnly: false,
    printCors: false,
    maxBytes: DEFAULT_SAFE_QUOTA_BYTES,
    mode: 'auto',
    dir: DEFAULT_TARGET_DIR,
    bucket: process.env.R2_BUCKET_NAME?.trim() || 'zaty-media',
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--force') opts.force = true;
    else if (arg === '--force-quota') opts.forceQuota = true;
    else if (arg === '--check-quota') opts.checkQuota = true;
    else if (arg === '--apply-cors') opts.applyCors = true;
    else if (arg === '--cors-only') {
      opts.corsOnly = true;
      opts.applyCors = true;
    }
    else if (arg === '--print-cors') opts.printCors = true;
    else if (arg.startsWith('--max-gb=')) {
      const gb = Number.parseFloat(arg.slice('--max-gb='.length).trim());
      if (!Number.isFinite(gb) || gb <= 0) {
        throw new Error(`Invalid --max-gb value: ${arg}`);
      }
      opts.maxBytes = Math.floor(gb * 1_000_000_000);
    }
    else if (arg.startsWith('--mode=')) opts.mode = arg.slice('--mode='.length).trim();
    else if (arg.startsWith('--dir=')) opts.dir = path.resolve(REPO_ROOT, arg.slice('--dir='.length).trim());
    else if (arg.startsWith('--bucket=')) opts.bucket = arg.slice('--bucket='.length).trim();
    else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: node scripts/upload-r2-media.mjs [options]
  --dry-run          Print planned uploads, headers, and CORS policy without uploading
  --check-quota      Inspect remote R2 bucket usage vs Cloudflare's 10 GB free tier
  --force            Upload even if remote ETag matches local MD5 (S3 mode)
  --force-quota      Bypass the 8.5 GB safety ceiling guard (not recommended)
  --max-gb=<n>       Override safety ceiling in GB (default: 8.5 GB below 10 GB free tier)
  --apply-cors       Apply R2 CORS policy (supports Range 206 audio streaming)
  --cors-only        Apply R2 CORS policy without re-uploading media objects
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

function buildWranglerCorsConfig(rules) {
  return {
    rules: rules.map((r) => ({
      allowed: {
        origins: r.AllowedOrigins,
        methods: r.AllowedMethods,
        headers: r.AllowedHeaders,
      },
      exposeHeaders: r.ExposeHeaders,
      maxAgeSeconds: r.MaxAgeSeconds,
    })),
  };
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

function normalizeDigits(text) {
  return String(text || '')
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .replace(/\u066B/g, '.')
    .replace(/,/g, '');
}

function parseSizeToBytes(rawSize) {
  const norm = normalizeDigits(rawSize).trim();
  const match = /^([0-9]+(?:\.[0-9]+)?)\s*(B|KB|KIB|MB|MIB|GB|GIB|TB|TIB)$/i.exec(norm);
  if (!match) return null;
  const val = Number.parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  const multipliers = {
    B: 1,
    KB: 1e3,
    KIB: 1024,
    MB: 1e6,
    MIB: 1024 ** 2,
    GB: 1e9,
    GIB: 1024 ** 3,
    TB: 1e12,
    TIB: 1024 ** 4,
  };
  return Math.round(val * (multipliers[unit] ?? 1));
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1000) return `${Math.round(bytes || 0)} B`;
  if (bytes < 1e6) return `${(bytes / 1e3).toFixed(2)} KB`;
  if (bytes < 1e9) return `${(bytes / 1e6).toFixed(2)} MB`;
  return `${(bytes / 1e9).toFixed(3)} GB`;
}

function resolveWranglerRunner(args) {
  const localWranglerBin = path.join(REPO_ROOT, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
  if (fs.existsSync(localWranglerBin)) {
    return {
      cmd: process.execPath,
      args: [localWranglerBin, ...args],
      shell: false,
    };
  }
  return {
    cmd: process.platform === 'win32' ? 'npx.cmd' : 'npx',
    args: ['wrangler', ...args],
    shell: process.platform === 'win32',
  };
}

function runWrangler(args, { capture = false } = {}) {
  const spec = resolveWranglerRunner(args);
  const res = spawnSync(spec.cmd, spec.args, {
    cwd: REPO_ROOT,
    shell: spec.shell,
    encoding: capture ? 'utf8' : undefined,
    stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
  });
  if (res.error) {
    throw res.error;
  }
  return res;
}

function getRemoteBucketUsageWrangler(bucket) {
  const res = runWrangler(['r2', 'bucket', 'info', bucket], { capture: true });
  const combined = `${res.stdout || ''}\n${res.stderr || ''}`;
  if (res.status !== 0) {
    return { available: false, bucketSizeBytes: 0, objectCount: 0, raw: combined.trim() };
  }
  const sizeMatch = /bucket_size:\s*([^\r\n]+)/i.exec(combined);
  const countMatch = /object_count:\s*([^\r\n]+)/i.exec(combined);
  const bucketSizeBytes = sizeMatch ? (parseSizeToBytes(sizeMatch[1]) ?? 0) : 0;
  const objectCount = countMatch
    ? Number.parseInt(normalizeDigits(countMatch[1]).replace(/\D+/g, ''), 10) || 0
    : 0;
  return { available: true, bucketSizeBytes, objectCount, raw: combined.trim() };
}

function assertWithinQuota({
  localBytes,
  remoteBytes,
  maxBytes,
  plannedClassAOps,
  forceQuota,
}) {
  const projectedBytes = (remoteBytes || 0) + localBytes;
  const freePct = ((projectedBytes / R2_FREE_TIER_BYTES) * 100).toFixed(3);
  const opsPct = ((plannedClassAOps / R2_FREE_CLASS_A_LIMIT) * 100).toFixed(4);

  console.log(
    `Quota check: current=${formatBytes(remoteBytes)} + batch=${formatBytes(localBytes)} => projected=${formatBytes(projectedBytes)} (${freePct}% of 10.0 GB free tier; safe guard=${formatBytes(maxBytes)})`,
  );
  console.log(
    `Operations:  planned Class A PUTs=${plannedClassAOps} (${opsPct}% of 1,000,000/month free)`,
  );

  if (projectedBytes > maxBytes && !forceQuota) {
    throw new Error(
      `Aborted to protect Cloudflare R2 $0 free tier: projected bucket size (${formatBytes(projectedBytes)}) exceeds safety ceiling (${formatBytes(maxBytes)} / 10 GB limit). Pass --force-quota only if intended.`,
    );
  }
}

function uploadViaWrangler(bucket, objectKey, filePath, contentType) {
  const res = runWrangler([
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
  ]);
  if (res.status !== 0) {
    throw new Error(`wrangler r2 object put failed for ${objectKey} (exit ${res.status})`);
  }
}

function applyCorsViaWrangler(bucket, corsPolicy) {
  const wranglerCors = buildWranglerCorsConfig(corsPolicy);
  const tmpFile = path.join(os.tmpdir(), `zaty-r2-cors-${Date.now()}.json`);
  fs.writeFileSync(tmpFile, JSON.stringify(wranglerCors, null, 2), 'utf8');
  try {
    const res = runWrangler(['r2', 'bucket', 'cors', 'set', bucket, '--file', tmpFile, '-y']);
    if (res.status !== 0) {
      throw new Error(`wrangler r2 bucket cors set failed for ${bucket} (exit ${res.status})`);
    }
  } finally {
    try {
      fs.unlinkSync(tmpFile);
    } catch {
      // Ignore temp cleanup failures
    }
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const corsPolicy = getCorsPolicyObject();

  if (opts.printCors) {
    console.log(JSON.stringify(buildWranglerCorsConfig(corsPolicy), null, 2));
    return;
  }

  if (opts.checkQuota) {
    const usage = getRemoteBucketUsageWrangler(opts.bucket);
    if (!usage.available) {
      console.error(`Unable to read bucket info for '${opts.bucket}': ${usage.raw}`);
      process.exit(1);
    }
    const localAll = collectFiles(DEFAULT_MEDIA_ROOT);
    const localAllBytes = localAll.reduce((sum, f) => sum + fs.statSync(f).size, 0);
    const effectiveBytes = Math.max(usage.bucketSizeBytes, localAllBytes);
    const pct = ((effectiveBytes / R2_FREE_TIER_BYTES) * 100).toFixed(4);
    const remaining = Math.max(0, R2_FREE_TIER_BYTES - effectiveBytes);
    console.log(`R2 Bucket Quota Report (${opts.bucket})`);
    console.log(`  Remote metrics: ${usage.objectCount} objects, ${formatBytes(usage.bucketSizeBytes)} (Cloudflare metrics can lag a few minutes after upload)`);
    console.log(`  Local media:    ${localAll.length} files, ${formatBytes(localAllBytes)} under public/media`);
    console.log(`  Effective load: ${formatBytes(effectiveBytes)} (${pct}% of 10.0 GB free tier)`);
    console.log(`  Remaining:      ${formatBytes(remaining)} until 10.0 GB cap (safe guard=${formatBytes(opts.maxBytes)})`);
    if (effectiveBytes > opts.maxBytes) {
      console.error('  WARNING: Media footprint exceeds configured safety guard!');
      process.exit(2);
    }
    return;
  }

  if (opts.corsOnly) {
    let transport = opts.mode;
    if (transport === 'auto') {
      transport = hasS3Creds() ? 's3' : 'wrangler';
    }
    if (opts.dryRun) {
      console.log(JSON.stringify(buildWranglerCorsConfig(corsPolicy), null, 2));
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
      console.log(`  [cors] Applied CORS policy to bucket ${opts.bucket} via S3 API`);
      return;
    }
    if (transport === 'wrangler') {
      applyCorsViaWrangler(opts.bucket, corsPolicy);
      console.log(`  [cors] Applied CORS policy to bucket ${opts.bucket} via Wrangler`);
      return;
    }
    console.error(`Unknown mode: ${transport}`);
    process.exit(1);
  }

  const files = collectFiles(opts.dir);
  if (files.length === 0) {
    console.error(`No media files found in ${opts.dir}`);
    process.exit(1);
  }

  const fileEntries = files.map((filePath) => ({
    filePath,
    key: toObjectKey(filePath),
    size: fs.statSync(filePath).size,
    contentType: getContentType(filePath),
  }));
  const localTotalBytes = fileEntries.reduce((sum, entry) => sum + entry.size, 0);

  let transport = opts.mode;
  if (transport === 'auto') {
    transport = hasS3Creds() ? 's3' : 'wrangler';
  }

  console.log(`Zaty R2 Media Sync (${opts.dryRun ? 'DRY RUN' : transport.toUpperCase()})`);
  console.log(`Bucket: ${opts.bucket}`);
  console.log(`Files:  ${fileEntries.length} (${formatBytes(localTotalBytes)}) from ${path.relative(REPO_ROOT, opts.dir)}`);

  if (opts.dryRun) {
    assertWithinQuota({
      localBytes: localTotalBytes,
      remoteBytes: 0,
      maxBytes: opts.maxBytes,
      plannedClassAOps: fileEntries.length,
      forceQuota: opts.forceQuota,
    });
    for (const entry of fileEntries) {
      console.log(
        `  [dry-run] PUT ${opts.bucket}/${entry.key} (${entry.size} B) | Content-Type: ${entry.contentType} | Cache-Control: ${CACHE_CONTROL}`,
      );
    }
    console.log('\nCORS Policy (Wrangler R2 API Format, Range 206 + Offline Cache Ready):');
    console.log(JSON.stringify(buildWranglerCorsConfig(corsPolicy), null, 2));
    return;
  }

  if (transport === 's3') {
    if (!hasS3Creds()) {
      console.error(
        'Missing R2 S3 credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY). Run with --dry-run or --mode=wrangler.',
      );
      process.exit(1);
    }

    assertWithinQuota({
      localBytes: localTotalBytes,
      remoteBytes: 0,
      maxBytes: opts.maxBytes,
      plannedClassAOps: fileEntries.length,
      forceQuota: opts.forceQuota,
    });

    const accountId = process.env.R2_ACCOUNT_ID.trim();
    const accessKeyId = process.env.R2_ACCESS_KEY_ID.trim();
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY.trim();

    let uploaded = 0;
    let skipped = 0;

    for (const entry of fileEntries) {
      const { filePath, key, contentType } = entry;
      const buf = fs.readFileSync(filePath);
      const localMd5 = md5Hex(buf);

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
    const usage = getRemoteBucketUsageWrangler(opts.bucket);
    assertWithinQuota({
      localBytes: localTotalBytes,
      remoteBytes: usage.available ? usage.bucketSizeBytes : 0,
      maxBytes: opts.maxBytes,
      plannedClassAOps: fileEntries.length,
      forceQuota: opts.forceQuota,
    });

    for (const entry of fileEntries) {
      uploadViaWrangler(opts.bucket, entry.key, entry.filePath, entry.contentType);
    }
    if (opts.applyCors) {
      applyCorsViaWrangler(opts.bucket, corsPolicy);
      console.log(`  [cors] Applied CORS policy to bucket ${opts.bucket}`);
    }

    const after = getRemoteBucketUsageWrangler(opts.bucket);
    if (after.available) {
      const afterPct = ((after.bucketSizeBytes / R2_FREE_TIER_BYTES) * 100).toFixed(4);
      console.log(
        `Post-upload quota: objects=${after.objectCount}, size=${formatBytes(after.bucketSizeBytes)} (${afterPct}% of 10.0 GB free tier)`,
      );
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
