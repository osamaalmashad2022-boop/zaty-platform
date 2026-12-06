import type { Client, InStatement, Transaction } from '@libsql/client';
import { getDbClient } from './client';

export interface DemoActivationCodeSeed {
  code: string;
  plan: string;
  maxUses: number;
}

export const DEMO_ACTIVATION_CODES: DemoActivationCodeSeed[] = [
  { code: 'ICT-2027-PRO', plan: 'premium', maxUses: 1000 },
  { code: 'PREP3-VIP', plan: 'premium', maxUses: 1000 },
];

const SCHEMA_STATEMENTS: InStatement[] = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password_hash TEXT,
    guardian_consent_at INTEGER NOT NULL,
    tier TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'premium')),
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS learning_events (
    event_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL DEFAULT 'prep3-term1',
    type TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    station_id TEXT,
    payload_json TEXT NOT NULL,
    cairo_date TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS friction_events (
    id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL DEFAULT 'prep3-term1',
    lesson_id TEXT NOT NULL,
    station_id TEXT,
    block_id TEXT NOT NULL,
    block_type TEXT NOT NULL,
    attempts_before_pass INTEGER NOT NULL DEFAULT 1,
    wrong_count INTEGER NOT NULL DEFAULT 0,
    is_correct INTEGER NOT NULL DEFAULT 1,
    error_kind TEXT,
    cairo_date TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS flashcard_state (
    user_id TEXT NOT NULL,
    card_id TEXT NOT NULL,
    course_id TEXT NOT NULL DEFAULT 'prep3-term1',
    box INTEGER NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'review_again',
    review_count INTEGER NOT NULL DEFAULT 0,
    station_id TEXT,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, course_id, card_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS activation_codes (
    code TEXT PRIMARY KEY,
    plan TEXT NOT NULL DEFAULT 'premium',
    max_uses INTEGER NOT NULL DEFAULT 1,
    used_count INTEGER NOT NULL DEFAULT 0,
    expires_at INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS anonymous_friction_stats (
    course_id TEXT NOT NULL DEFAULT 'prep3-term1',
    lesson_id TEXT NOT NULL,
    block_id TEXT NOT NULL,
    block_type TEXT NOT NULL,
    total_attempts INTEGER NOT NULL DEFAULT 0,
    total_wrong INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (course_id, lesson_id, block_id)
  )`,
  `CREATE TABLE IF NOT EXISTS grade_rate_limits (
    ip_key TEXT NOT NULL,
    window_key TEXT NOT NULL,
    request_count INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (ip_key, window_key)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id)`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)`,
  `CREATE INDEX IF NOT EXISTS idx_learning_events_user_id ON learning_events(user_id, created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_friction_events_user_id ON friction_events(user_id, created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_grade_rate_limits_updated_at ON grade_rate_limits(updated_at)`,
];

const globalForSchema = globalThis as typeof globalThis & {
  __slSchemaInitPromises?: WeakMap<Client, Promise<void>>;
};

function getSchemaInitMap(): WeakMap<Client, Promise<void>> {
  if (!globalForSchema.__slSchemaInitPromises) {
    globalForSchema.__slSchemaInitPromises = new WeakMap<Client, Promise<void>>();
  }
  return globalForSchema.__slSchemaInitPromises;
}

type CompositeTableName =
  | 'learning_events'
  | 'friction_events'
  | 'flashcard_state'
  | 'anonymous_friction_stats';

interface TableInfoSnapshot {
  columns: Set<string>;
  pkColumns: string[];
}

const TARGET_PK_COLUMNS: Record<CompositeTableName, readonly string[]> = {
  learning_events: ['user_id', 'event_id'],
  friction_events: ['user_id', 'id'],
  flashcard_state: ['user_id', 'course_id', 'card_id'],
  anonymous_friction_stats: ['course_id', 'lesson_id', 'block_id'],
};

const COMPOSITE_MIGRATION_TABLES: readonly CompositeTableName[] = [
  'learning_events',
  'friction_events',
  'flashcard_state',
  'anonymous_friction_stats',
];

async function inspectTable(
  executor: Pick<Client | Transaction, 'execute'>,
  table: CompositeTableName,
): Promise<TableInfoSnapshot> {
  const res = await executor.execute(`PRAGMA table_info(${table})`);
  const columns = new Set<string>();
  const pkEntries: Array<{ order: number; name: string }> = [];

  for (const row of res.rows) {
    const name = String(row.name ?? '');
    if (!name) continue;
    columns.add(name);
    const pkOrder = Number(row.pk ?? 0);
    if (pkOrder > 0) {
      pkEntries.push({ order: pkOrder, name });
    }
  }

  pkEntries.sort((a, b) => a.order - b.order);
  return {
    columns,
    pkColumns: pkEntries.map((entry) => entry.name),
  };
}

function pkMatchesTarget(
  actual: readonly string[],
  expected: readonly string[],
): boolean {
  if (actual.length !== expected.length) return false;
  return actual.every((col, index) => col === expected[index]);
}

function normalizedCourseIdSql(hasCourseIdColumn: boolean): string {
  if (!hasCourseIdColumn) {
    return `'prep3-term1'`;
  }
  return `CASE
    WHEN TRIM(course_id) IN ('prep3-term2', 'prep3-term2-ict', 'term-2') THEN 'prep3-term2-ict'
    WHEN TRIM(course_id) IN ('prep3-term1', 'term-1') OR course_id IS NULL OR TRIM(course_id) = '' THEN 'prep3-term1'
    ELSE TRIM(course_id)
  END`;
}

function buildRebuildStatements(
  table: CompositeTableName,
  hasCourseId: boolean,
): InStatement[] {
  const courseIdExpr = normalizedCourseIdSql(hasCourseId);
  const tempTable = `${table}_new`;

  if (table === 'learning_events') {
    return [
      `DROP TABLE IF EXISTS ${tempTable}`,
      `CREATE TABLE ${tempTable} (
        event_id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        course_id TEXT NOT NULL DEFAULT 'prep3-term1',
        type TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        station_id TEXT,
        payload_json TEXT NOT NULL,
        cairo_date TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (user_id, event_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `INSERT OR IGNORE INTO ${tempTable} (
        event_id, user_id, course_id, type, lesson_id, station_id, payload_json, cairo_date, created_at
      )
      SELECT
        event_id, user_id, ${courseIdExpr}, type, lesson_id, station_id, payload_json, cairo_date, created_at
      FROM learning_events
      WHERE EXISTS (SELECT 1 FROM users u WHERE u.id = learning_events.user_id)`,
      `DROP TABLE learning_events`,
      `ALTER TABLE ${tempTable} RENAME TO learning_events`,
    ];
  }

  if (table === 'friction_events') {
    return [
      `DROP TABLE IF EXISTS ${tempTable}`,
      `CREATE TABLE ${tempTable} (
        id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        course_id TEXT NOT NULL DEFAULT 'prep3-term1',
        lesson_id TEXT NOT NULL,
        station_id TEXT,
        block_id TEXT NOT NULL,
        block_type TEXT NOT NULL,
        attempts_before_pass INTEGER NOT NULL DEFAULT 1,
        wrong_count INTEGER NOT NULL DEFAULT 0,
        is_correct INTEGER NOT NULL DEFAULT 1,
        error_kind TEXT,
        cairo_date TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (user_id, id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `INSERT OR IGNORE INTO ${tempTable} (
        id, user_id, course_id, lesson_id, station_id, block_id, block_type,
        attempts_before_pass, wrong_count, is_correct, error_kind, cairo_date, created_at
      )
      SELECT
        id, user_id, ${courseIdExpr}, lesson_id, station_id, block_id, block_type,
        attempts_before_pass, wrong_count, is_correct, error_kind, cairo_date, created_at
      FROM friction_events
      WHERE EXISTS (SELECT 1 FROM users u WHERE u.id = friction_events.user_id)`,
      `DROP TABLE friction_events`,
      `ALTER TABLE ${tempTable} RENAME TO friction_events`,
    ];
  }

  if (table === 'flashcard_state') {
    return [
      `DROP TABLE IF EXISTS ${tempTable}`,
      `CREATE TABLE ${tempTable} (
        user_id TEXT NOT NULL,
        card_id TEXT NOT NULL,
        course_id TEXT NOT NULL DEFAULT 'prep3-term1',
        box INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'review_again',
        review_count INTEGER NOT NULL DEFAULT 0,
        station_id TEXT,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (user_id, course_id, card_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )`,
      `INSERT OR IGNORE INTO ${tempTable} (
        user_id, card_id, course_id, box, status, review_count, station_id, updated_at
      )
      SELECT
        user_id, card_id, ${courseIdExpr}, box, status, review_count, station_id, updated_at
      FROM flashcard_state
      WHERE EXISTS (SELECT 1 FROM users u WHERE u.id = flashcard_state.user_id)
      ORDER BY updated_at DESC`,
      `DROP TABLE flashcard_state`,
      `ALTER TABLE ${tempTable} RENAME TO flashcard_state`,
    ];
  }

  return [
    `DROP TABLE IF EXISTS ${tempTable}`,
    `CREATE TABLE ${tempTable} (
      course_id TEXT NOT NULL DEFAULT 'prep3-term1',
      lesson_id TEXT NOT NULL,
      block_id TEXT NOT NULL,
      block_type TEXT NOT NULL,
      total_attempts INTEGER NOT NULL DEFAULT 0,
      total_wrong INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (course_id, lesson_id, block_id)
    )`,
    `INSERT INTO ${tempTable} (
      course_id, lesson_id, block_id, block_type, total_attempts, total_wrong, updated_at
    )
    SELECT
      ${courseIdExpr},
      lesson_id,
      block_id,
      MAX(block_type),
      SUM(COALESCE(total_attempts, 0)),
      SUM(COALESCE(total_wrong, 0)),
      MAX(COALESCE(updated_at, 0))
    FROM anonymous_friction_stats
    GROUP BY ${courseIdExpr}, lesson_id, block_id`,
    `DROP TABLE anonymous_friction_stats`,
    `ALTER TABLE ${tempTable} RENAME TO anonymous_friction_stats`,
  ];
}

export function shouldSeedDemoActivationCodes(): boolean {
  return (
    process.env.NODE_ENV !== 'production' ||
    process.env.SEED_DEMO_CODES === 'true'
  );
}

function isSqliteBusyError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  if (code === 'SQLITE_BUSY') return true;
  const msg = (err as { message?: unknown }).message;
  return typeof msg === 'string' && /SQLITE_BUSY|database is locked/i.test(msg);
}

async function rebuildLegacyTablesAtomically(client: Client): Promise<void> {
  const maxAttempts = 10;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let tx: Transaction | null = null;
    try {
      tx = await client.transaction('write');
      for (const table of COMPOSITE_MIGRATION_TABLES) {
        const info = await inspectTable(tx, table);
        const hasCourseId = info.columns.has('course_id');
        const hasTargetPk = pkMatchesTarget(info.pkColumns, TARGET_PK_COLUMNS[table]);

        if (!hasCourseId || !hasTargetPk) {
          for (const stmt of buildRebuildStatements(table, hasCourseId)) {
            await tx.execute(stmt);
          }
        }
      }
      await tx.commit();
      return;
    } catch (err) {
      if (tx) {
        try {
          await tx.rollback();
        } catch {
          // Ignore rollback errors
        }
      }
      if (isSqliteBusyError(err) && attempt < maxAttempts) {
        const jitterMs = Math.floor(Math.random() * 20);
        await new Promise((resolve) =>
          setTimeout(resolve, 15 * attempt + jitterMs),
        );
        continue;
      }
      throw err;
    }
  }
}

async function runSchemaInitialization(client: Client): Promise<void> {
  const statements: InStatement[] = [...SCHEMA_STATEMENTS];

  if (shouldSeedDemoActivationCodes()) {
    statements.push(
      ...DEMO_ACTIVATION_CODES.map((seed) => ({
        sql: `INSERT OR IGNORE INTO activation_codes (code, plan, max_uses, used_count, expires_at)
              VALUES (?, ?, ?, 0, NULL)`,
        args: [seed.code, seed.plan, seed.maxUses],
      })),
    );
  }

  await client.batch(statements, 'write');

  // Safely rebuild any legacy SQLite tables lacking course_id or composite primary keys inside a write tx
  await rebuildLegacyTablesAtomically(client);

  await client.batch(
    [
      `CREATE INDEX IF NOT EXISTS idx_learning_events_user_id ON learning_events(user_id, created_at)`,
      `CREATE INDEX IF NOT EXISTS idx_learning_events_user_course ON learning_events(user_id, course_id, created_at)`,
      `CREATE INDEX IF NOT EXISTS idx_friction_events_user_id ON friction_events(user_id, created_at)`,
    ],
    'write',
  );
}

/**
 * Idempotently initializes all v2/v3 tables, indexes, and demo activation codes.
 * Safe to call on every server request; runs once per Client instance.
 */
export async function ensureSchema(clientOverride?: Client): Promise<Client> {
  const client = clientOverride ?? getDbClient();
  const initMap = getSchemaInitMap();

  let pending = initMap.get(client);
  if (!pending) {
    pending = runSchemaInitialization(client).catch((err) => {
      initMap.delete(client);
      throw err;
    });
    initMap.set(client, pending);
  }

  await pending;
  return client;
}
