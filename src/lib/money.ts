// Geld-Hilfen. Beträge werden intern als ganze Cent gespeichert (12,50 € = 1250),
// damit es keine Rundungsfehler durch Fließkommazahlen gibt.
// Keine Framework-Importe, damit die Funktionen mit Node testbar sind.

/** Wandelt Cent in Anzeige-Text um, z.B. -125050 → "-1.250,50 €". */
export function formatEuro(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.round(Math.abs(cents));
  const euros = Math.floor(abs / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rest = String(abs % 100).padStart(2, '0');
  return `${sign}${euros},${rest} €`;
}

/**
 * Liest eine Eingabe wie "12,5", "12.50" oder "1.234,56" und gibt Cent zurück.
 * Ist die Eingabe ungültig oder leer, kommt null zurück.
 * Hinweis: Ohne Komma gilt der Punkt als Dezimaltrennzeichen ("1.234" = 1,23 €).
 */
export function parseEuroInput(input: string): number | null {
  const s = input.trim().replace(/\s/g, '');
  if (s === '') return null;
  const normalized = s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s;
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  return Math.round(Number(normalized) * 100);
}
