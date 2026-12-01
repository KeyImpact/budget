# Konzept: Budget-App (Android, lokal)

## Rohnotizen (Emirs Original, unverändert)

> ich möchte mit dir eine budget / finanz app planen und bauen. Ich hatte bisher immer eine excel die ich genutzt habe und dort meine ein und ausgaben eingetragen. Ich hatte verschiedene sparten wie Einnahmen, Ausgaben und eine Zusammenfassung und innerhalb der Ausgaben hatte ich kategorien wie Fixkosten, Einkäufe, Büro-Essen/Mittagessen, Freizeit, Anlagen, Tanken und Sonstiges. Ich bin mit der Struktur bzw den kategorien noch nicht 100% zufrieden und will das verbessern. Das ganze wird zusammengerechnet und zusammengefasst so dass ich eine übersicht habe mit meinem Verfügbaren Geld, meinen ganzen kosten und das was mir noch so übrig bleibt. Ich hätte auch gerne sowas wie ne prediciton für den Rest des Monats gern umgesetzt so dass ich weiß ich hab jetzt noch bswp. 300 Euro für die jeweiligen nächsten 2 Wochen die ich nutzen kann bevor mein gehalt wieder kommt. Im endeffekt möchte ich was, wo ich meine ausgaben tracken kann. Hilf mir dabei. Es soll eine Android App werden die lokal läuft. Ich wüsste nicht ob online funktjinalität irgendwas bringen würde. Aussredem frag ich mich ob eine anbindung an meine KReissparkassen app und paypal gehen würde so dass meine ausgaben sofort erfasst werden ohne dass ich was machen muss.

> Nachtrag: ich möchte auch die letzten Monate und kommenden Monate anschauen können. So möchte ich auch für die kommenden Monate anfallende Abos oder wiederkehrende Zahlungen sehen. Ich möchte auch gewisse Dinge einstellen können, wie die Ausgaben ändern, falls die falsch erkannt werden, oder einen anderen Namen passender finde. Außerdem möchte ich nicht nur ein Tagesbudget, sondern auch ein Wochenbudget, also das etwas granularer steuern können.

## Konzept

**Ziel:** Eine Android-App, die lokal auf dem Handy läuft, Ausgaben schnell erfasst und zeigt, was verfügbar ist, was übrig bleibt und wie viel pro Tag und pro Woche bis zum nächsten Gehalt ausgegeben werden kann.

**Nutzer:** Emir (allein). Keine Mehrbenutzer-Funktion.

**Technik:** Expo / React Native mit expo-sqlite (lokale SQLite-Datenbank). Kein Server, kein Cloud-Konto.
Begründung: Passt zu JS/TS-Kenntnissen und zum Mishkat-Stack. Android-Build über EAS.

**Bankanbindung (Version 1):** CSV-Import aus Sparkasse-Online-Banking und PayPal. Keine automatische Bank-API.
Begründung: Lokal, kostenlos, keine Zustimmung alle 90 Tage, keine Daten bei Dritten. Nachteil: einmal pro Woche kurz importieren.

**Funktionen Version 1:**
1. Buchung erfassen (Betrag, Kategorie, Datum, Notiz) in wenigen Sekunden
2. Monatsübersicht mit Pfeilen zu vergangenen und kommenden Monaten
3. Prognose: Tagesbudget und Wochenbudget bis zum Gehaltstag
4. Abos und wiederkehrende Zahlungen, sichtbar in künftigen Monaten, mit Abgleich gegen echte Buchungen
5. Korrigieren: Buchungen bearbeiten, Kategorie ändern, Umbenennungsregeln ("Ab jetzt so benennen")
6. Kategorien umbenennen, zusammenlegen, ausblenden
7. CSV-Import Sparkasse und PayPal mit Vorschau und Dublettenschutz
8. CSV-Export als Backup

**Nicht in Version 1:** Bank-API, Benachrichtigungen lesen, Cloud-Sync, iOS, Mehrwährung, Mehrbenutzer.

**Kategorien (neuer Vorschlag, übernommen):**

Ausgaben:
- Wohnen (Miete, Nebenkosten, Strom, Heizung)
- Versicherungen (Haftpflicht, Kranken, KFZ)
- Abos & Online (Streaming, Apps, Cloud)
- Telefon & Internet
- Lebensmittel
- Einkäufe (Kleidung, Haushalt, sonstige Waren)
- Essen unterwegs / Büro (Mittagessen, Kaffee)
- Mobilität (Tanken, Bahn, Parken, Werkstatt)
- Freizeit
- Gesundheit
- Sonstiges (klein halten)

Umbuchung (zählt nicht als Ausgabe): Sparen / Anlagen

Einnahmen: Gehalt, Sonstige Einnahmen

**Datenmodell:** siehe Plan (`C:\Users\Emir9\.claude\plans\ich-m-chte-mit-dir-magical-tide-of-7d589226-dcd3-4782-9573-ec3a9b957951.md`), Abschnitt "Datenmodell". Kurz: `categories`, `transactions`, `recurring`, `recurring_matches`, `rename_rules`, `settings`. Geld als Cent-Ganzzahl.

**Rechenlogik:**
- Verfügbar = Startguthaben + Einnahmen − Ausgaben
- Tagesbudget = (Verfügbar − geplante Zahlungen bis Gehaltstag) / Tage bis Gehaltstag
- Wochenbudget = gleiche Rechnung / Wochen bis Gehaltstag (Montag bis Sonntag)

**Umsetzungsreihenfolge:**
1. Gerüst (Expo, Tabs, Datenbank, Kategorien-Seed)
2. Erfassen, Verlauf, Korrigieren
3. Übersicht und Prognose
4. Abos und wiederkehrende Zahlungen
5. CSV-Import
6. Export/Backup
7. Feinschliff und Test-Build

Jeder Schritt bekommt `docs/plan-schritt-N.md` und wird erst nach Freigabe gebaut.

## Entscheidungen aus der Abstimmung (2026-12-01)

- **Gehaltstag:** Meistens am 27. oder 28., Spanne 27.–29. Ausnahme: im Dezember schon am 19. (Urlaub über Weihnachten). Pro Monat einstellbar, Standardwert 27.
- **Gehaltsbetrag:** Schwankt zwischen 3.100 € und 3.200 €. Pro Monat einstellbar. Für die Prognose gilt ein Schätzwert, bis der echte Betrag eingetragen ist.
- **Startguthaben:** Gemeint ist der Betrag am Monatsanfang, also Gehalt minus Fixkosten und alle anderen erwarteten Kosten. Die Prognose zieht die voraussichtlichen Einkäufe, Tankkosten usw. des Monats schon vorab ab (Durchschnitt aus früheren Monaten pro Kategorie).
- **Datenquellen:** Sparkasse liefert nur PDF, keine CSV in der App. Bankdaten kommen deshalb vorerst aus dem Online-Banking am PC (dort gibt es oft einen CSV-Export) oder manuell. PayPal-CSV liegt vor, enthält aber nur PayPal-Zahlungen (nicht die Bankkarte).
- **Excel-Altdaten:** Die bisherige Excel-Tabelle wird als CSV exportiert und importiert, damit frühere Monate in der App stehen. Der Import wird eigenständig gebaut (eigene Spaltenlogik), nicht über den Bank-Import. Einordnung: direkt nach Schritt 3, damit die Prognose mit echten Zahlen läuft.

## Offene Punkte

- **Abos von Hand anlegen oder aus dem Verlauf vorschlagen lassen?** Vorschlag: Vorschläge aus wiederkehrenden Beträgen, die du bestätigst. *(Antwort: offen)*
- **Wie weit in die Zukunft planen?** Vorschlag: 12 Monate. *(Antwort: offen)*
- **Excel-CSV:** Bitte Export in `C:\dev\budget-daten\` ablegen (außerhalb des Repos) und den Dateinamen nennen. *(Antwort: offen)*
- **Bank-API später?** Vorschlag: erst nach Version 1 entscheiden, Kosten und Datenschutz vorher klären. *(Antwort: offen)*
