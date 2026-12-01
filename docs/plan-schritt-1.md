# Plan Schritt 1: Gerüst

Status: ✅ erledigt 2026-12-01 (Freigabe durch Emir am selben Tag)

## Ergebnis
- Typecheck (`npm run typecheck`): grün
- Unit-Tests (`npm test`, Geld-Hilfen und Kategorien): 5 von 5 grün
- Lint (`npx expo lint`): grün
- `npx expo install --check`: Pakete passen zu Expo SDK 58
- `npx expo-doctor`: 20 von 20 Prüfungen bestanden
- Web-Export plus Headless-Browser (Chrome DevTools): Übersicht zeigt „Datenbank bereit. 14 Kategorien geladen“, Einstellungen listet alle Kategorien, keine Konsolenfehler
- Nicht geprüft: Android-Test-Build über EAS (braucht deinen Login im Terminal)

## Abweichungen vom Plan
- Expo-Template liegt in `src/app` (nicht `app/`), Tabs als flache Dateien
- `metro.config.js` ergänzt, damit `.wasm` für expo-sqlite im Web geladen wird
- `web.output` auf `single` gestellt, damit die Web-Vorschau ohne Server läuft
- Tab-Symbole fehlen noch (zeigen im Web ein Dreieck), kommt mit dem Feinschliff
- Migrationen-Test gegen echte SQLite nicht gemacht (kommt mit Schritt 2)

## Ziel
Eine lauffähige Expo-App mit vier Tabs und einer lokalen SQLite-Datenbank, die beim ersten Start die Standard-Kategorien anlegt. Noch keine Buchungsfunktion.

## Umfang
1. Expo-Projekt anlegen (`npx create-expo-app` bzw. Expo-Template, aktuelles SDK, mit `npx expo install` Pakete holen)
2. Tabs: Übersicht, Erfassen, Verlauf, Abos, Einstellungen (Platzhalter-Screens)
3. `expo-sqlite` einbinden, Migration Version 1 mit Tabellen `categories`, `transactions`, `recurring`, `recurring_matches`, `rename_rules`, `settings`
4. Kategorien-Seed aus `src/lib/categories.ts` (reine Daten, Ausgabe/Einnahme/Umbuchung)
5. Geldhilfen als reine Funktionen in `src/lib/money.ts` (Euro-Text, Cent ↔ Eingabe), Node-Test
6. `tsconfig` strikt, Lint, `.gitignore`, `CLAUDE.md` im Projekt

## Nicht in diesem Schritt
Buchungsformular, Summen, Prognose, Import.

## Prüfung vor "fertig"
- `npx tsc --noEmit` ohne Fehler
- Lint ohne Fehler
- Node-Test für `money.ts` und Kategorien-Seed grün
- `npx expo export --platform web` baut, Screenshot der vier Tabs in Edge headless
- Android-Test-Build über EAS: **nur auf dem Gerät prüfbar**, wird von dir angestoßen (interaktiver Login)

## Entscheidungen, die ich getroffen habe (kurz zur Prüfung)
- Keine Bibliothek für Diagramme in Schritt 1
- Datenbank-Migrationen als nummerierte Schritte in einer Datei, damit spätere Änderungen sauber nachziehbar sind
