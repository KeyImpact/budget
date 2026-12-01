// Öffnet die lokale Datenbank einmal für die ganze App.
import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import { migrate } from './migrations.ts';

const DATABASE_NAME = 'budget.db';

let dbPromise: Promise<SQLiteDatabase> | null = null;

/** Gibt die Datenbank zurück, öffnet und migriert sie beim ersten Aufruf. */
export function getDatabase(): Promise<SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await openDatabaseAsync(DATABASE_NAME);
      await db.execAsync('PRAGMA foreign_keys = ON');
      await migrate(db);
      return db;
    })();
  }
  return dbPromise;
}
