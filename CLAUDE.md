# Budget-App

Lokale Android-App (Expo / React Native, expo-sqlite) zum Erfassen und Planen von Ausgaben. Keine Server, kein Cloud-Konto.

Konzept: `docs/konzept.md`. Schritte: `docs/plan-schritt-N.md`. Gebaut wird nur nach Freigabe.

## Stand
- Konzept und Plan abgestimmt (2026-12-01)
- ✅ Schritt 1 (Gerüst) fertig 2026-12-01: Expo SDK 58, SQLite mit Schema v1 und 14 Kategorien
- Nächster Schritt: Schritt 2 (Erfassen, Verlauf, Korrigieren). Vorher Excel-Altdaten-Import einplanen (siehe konzept.md)
- Befehle: `npm test`, `npm run typecheck`, `npx expo lint`, `npx expo export --platform web`

## Struktur (geplant)
- `app/` Screens (Expo Router, Tabs)
- `src/db/` SQLite und Migrationen
- `src/lib/` reine Logik ohne Framework-Import (testbar mit Node)
- `docs/` Konzept und Schrittpläne

## Regeln
- Geld immer als Cent-Ganzzahl (`amount_cents`), nie Fließkomma
- Echte Finanzdaten nie ins Repo und nie in Tests; Testdaten mit Präfix `T3 `
- Sprache: Oberfläche und Kommentare Deutsch, Bezeichner Englisch
- Expo-Regeln: `@../_wissen/expo-supabase.md`
