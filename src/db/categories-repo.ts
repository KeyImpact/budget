// Lesezugriffe auf Kategorien.
import type { SQLiteDatabase } from 'expo-sqlite';
import type { CategoryKind } from '../lib/categories.ts';

export interface CategoryRow {
  id: number;
  key: string;
  name: string;
  kind: CategoryKind;
  sortOrder: number;
}

/** Alle nicht ausgeblendeten Kategorien, sortiert nach sort_order. */
export async function listCategories(db: SQLiteDatabase): Promise<CategoryRow[]> {
  return db.getAllAsync<CategoryRow>(
    `SELECT id, key, name, kind, sort_order AS sortOrder
       FROM categories
      WHERE archived = 0
      ORDER BY sort_order`,
  );
}
