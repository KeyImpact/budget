// Standard-Kategorien. Der "key" ist ein stabiler Name, den Code und Importe nutzen.
// Der Anzeigename darf später geändert werden, der key nicht.

export type CategoryKind = 'expense' | 'income' | 'transfer';

export interface CategorySeed {
  key: string;
  name: string;
  kind: CategoryKind;
  sortOrder: number;
}

export const DEFAULT_CATEGORIES: CategorySeed[] = [
  // Ausgaben
  { key: 'wohnen', name: 'Wohnen', kind: 'expense', sortOrder: 10 },
  { key: 'versicherungen', name: 'Versicherungen', kind: 'expense', sortOrder: 20 },
  { key: 'abos_online', name: 'Abos & Online', kind: 'expense', sortOrder: 30 },
  { key: 'telefon_internet', name: 'Telefon & Internet', kind: 'expense', sortOrder: 40 },
  { key: 'lebensmittel', name: 'Lebensmittel', kind: 'expense', sortOrder: 50 },
  { key: 'einkaeufe', name: 'Einkäufe', kind: 'expense', sortOrder: 60 },
  { key: 'essen_unterwegs', name: 'Essen unterwegs / Büro', kind: 'expense', sortOrder: 70 },
  { key: 'mobilitaet', name: 'Mobilität', kind: 'expense', sortOrder: 80 },
  { key: 'freizeit', name: 'Freizeit', kind: 'expense', sortOrder: 90 },
  { key: 'gesundheit', name: 'Gesundheit', kind: 'expense', sortOrder: 100 },
  { key: 'sonstiges', name: 'Sonstiges', kind: 'expense', sortOrder: 110 },
  // Umbuchung (zählt nicht als Ausgabe)
  { key: 'sparen', name: 'Sparen / Anlagen', kind: 'transfer', sortOrder: 200 },
  // Einnahmen
  { key: 'gehalt', name: 'Gehalt', kind: 'income', sortOrder: 300 },
  { key: 'sonstige_einnahmen', name: 'Sonstige Einnahmen', kind: 'income', sortOrder: 310 },
];
