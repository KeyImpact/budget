// Hook: lädt die Kategorien aus der lokalen Datenbank.
import { useEffect, useState } from 'react';
import { getDatabase } from './database.ts';
import { listCategories, type CategoryRow } from './categories-repo.ts';

export function useCategories() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const db = await getDatabase();
        const rows = await listCategories(db);
        if (active) setCategories(rows);
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : 'Unbekannter Fehler');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { categories, error, loading };
}
