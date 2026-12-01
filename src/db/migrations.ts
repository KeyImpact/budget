// Datenbank-Schema. Jede Version ist ein Schritt. Nie eine alte Version nachträglich ändern,
// sondern eine neue anhängen. Die aktuelle Version steht in SQLite unter "user_version".
import type { SQLiteDatabase } from 'expo-sqlite';
import { DEFAULT_CATEGORIES } from '../lib/categories.ts';

const MIGRATION_1 = `
CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('expense', 'income', 'transfer')),
  sort_order INTEGER NOT NULL,
  archived INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE transactions (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  note TEXT,
  source TEXT NOT NULL CHECK (source IN ('manual', 'csv_sparkasse', 'csv_paypal')),
  import_hash TEXT UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE recurring (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  due_day INTEGER NOT NULL CHECK (due_day BETWEEN 1 AND 31),
  interval TEXT NOT NULL CHECK (interval IN ('monthly', 'quarterly', 'yearly')),
  start_month TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE recurring_matches (
  recurring_id TEXT NOT NULL REFERENCES recurring(id),
  transaction_id TEXT NOT NULL UNIQUE REFERENCES transactions(id),
  PRIMARY KEY (recurring_id, transaction_id)
);

CREATE TABLE rename_rules (
  id TEXT PRIMARY KEY,
  pattern TEXT NOT NULL,
  new_name TEXT NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  priority INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

// Migrationen in Reihenfolge. Die Zahl ist die Version, die danach in user_version steht.
const MIGRATIONS: { version: number; sql: string }[] = [{ version: 1, sql: MIGRATION_1 }];

/** Legt Standard-Kategorien an. Nur in Migration 1 aufgerufen, danach nie wieder. */
async function seedCategories(db: SQLiteDatabase): Promise<void> {
  for (const c of DEFAULT_CATEGORIES) {
    await db.runAsync(
      'INSERT INTO categories (key, name, kind, sort_order) VALUES (?, ?, ?, ?)',
      c.key,
      c.name,
      c.kind,
      c.sortOrder,
    );
  }
}

/** Bringt die Datenbank auf die neueste Version. Läuft beim App-Start. */
export async function migrate(db: SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = row?.user_version ?? 0;

  for (const m of MIGRATIONS) {
    if (m.version <= current) continue;
    await db.withTransactionAsync(async () => {
      await db.execAsync(m.sql);
      if (m.version === 1) await seedCategories(db);
      await db.execAsync(`PRAGMA user_version = ${m.version}`);
    });
  }
}
