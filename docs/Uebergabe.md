# Übergabe – Stand 20.12.2026

Diese Datei hält den aktuellen Stand, die nächsten Schritte und die offenen Punkte. Die Chronik bis zum 17.11.2026 (wer was wann warum entschieden hat, Details zu einzelnen Funktionen) steht in `Uebergabe-Archiv.md`; dort nachschlagen, wenn eine frühere Entscheidung oder ein Detail gebraucht wird.

## Kurzfassung

**Stand 20.12.2026 (So, Abend vor dem Wiedereinstieg):** Export `transformation16-2026-12-20.json` und drei Garmin-Screenshots (Dropbox-Hauptordner) ausgewertet, Ergebnisse in `Block3-Wochen9-13.md` Abschnitte 7–10. **Woche 10 mit drei von fünf Einheiten** (Push 23.11., Beine 25.11., Pull 26.11.; Kabel-Kniebeuge 72,5 lb × 6, RDL 125 lb × 8, Schrägdrücken 35 lb × 10, Pull-Ups 4 × 8, Push-Ups 3 × 30 unbroken), danach **gut drei Wochen Pause:** erst Zeitmangel, ab 30.11. Infekt (verschleimt, schlapp, kein Fieber, Nacht-HRV zeitweise in den 30ern). Am 20.12. weitgehend erholt. **Neu: Laufband CardioStrong TX90 (2020) im Haus;** erster Lauf Fr 18.12.: 5 min 6 km/h + 25 min 8 km/h, Polar-Armgurt Ø 144 / max. 159, was der User für deutlich zu hoch hält (gefühlt locker). **Umgesetzt:** (1) **Wiedereinstieg als neue Wochen 11 und 12** (`w11`, `w12` in `plan.ts`): Woche 11 mit drei leichten Kraft-Einheiten (2 Sätze, rund 85 %, `hold` + `maxLb`, RIR 3–4) und zwei Läufen auf dem Laufband, Woche 12 mit der gewohnten Aufteilung bei 3 Sätzen und RIR 2–3, Burpee-Intervalle 6 Runden. Die früheren Wochen 11/12 sind jetzt 13/14 (`buildBlock3Week(10 | 13 | 14)`, Schrägdrücken bis 42,5/45 lb, Zone 2 auf dem Laufband), Challenge ist Woche 15, Block 4 liegt auf 16–19, **der Plan hat 19 Wochen**; Fototermine Wochen 1/5/9/16/20, Mobility-Check Wochen 1/4/8/15/19. (2) **Ausgefallene Wochen pausieren:** `missedWeeks()`/`withPausesUntil()` in `planShift.ts`, Karte `MissedWeeksCard` auf „Heute“ und der Wochenseite; ein Tipp macht aus den Kalenderwochen 30.11.–20.12. drei Pausen, Woche 11 beginnt dann am Mo 21.12., Plan-Ende So 21.02.2027. **Das muss der User am Handy einmal antippen** (Profil liegt nur auf dem Gerät). (3) Laufband: `laufen-z2` beschreibt jetzt das Laufband, Baustein `treadmill()` in `plan.ts`, gesteuert wird nach Sprechtest, bis die Pulsanzeige geprüft ist. 71 Tests.

Arbeitsweise: Der User testet jede Änderung direkt am Handy (Update-Knopf) und meldet Auffälligkeiten. Getestete Änderungen dürfen ohne Rückfrage committet und gepusht werden (siehe Memory `feedback-commit-push-allowed`); in der Shell ist keine Git-Identität gesetzt, deshalb `git -c user.name="René" -c user.email="rene.sch@gmx.net" commit …`.

## Was fertig ist

- **Konzept und Recherche:** `Trainingskonzept.md` mit Studienlage (PubMed, Consensus, alle Quellen verlinkt), 16-Wochen-Architektur in 4 Blöcken mit Challenge-Wochen, alle Entscheidungen des Users dokumentiert (Abschnitt 5).
- **Block 1 komplett:** `Block1-Wochen1-4.md`, Woche 1 mit Einstufung (10RM an der Bio Force, Max-Tests Push-Ups, Pull-Ups, Dips, Plank, 5-min-Burpees, Cooper-Test in Woche 2), Woche 4 Kraftausdauer-Challenge mit Formeln.
- **Übungsbibliothek:** `Uebungsbibliothek.md` nach der Finnlo-Anleitung (110 Übungen). Fotos in `app/public/img/bioforce/` als WebP (457 × 644 px, zusammen 4,5 MB), aus der Anleitung der Extreme (`docs/BioForce-Bedienungsanleitung-NEU.pdf`, 73 MB, per `.gitignore` nur lokal, Quelle https://manuals.hammer.de/3841.pdf); Nummerierung folgt der alten Anleitung.
- **App Phase 1:** Heute, geführtes Training, Woche, Plan, Übungen, Nachtragen, Körper, Einstellungen mit Export/Import. Details in `App-Anleitung.md`.
- **App Phase 2:** Auswertungs-Tab „Analyse“ (`src/lib/stats.ts` + `src/pages/Stats.tsx`, Route `/stats`) und Startbildschirm als Dashboard (`src/lib/dashboard.ts` + `src/pages/Today.tsx`).
- **Hosting:** GitHub Pages, Repo `rene-777/Fitnessapp` (öffentlich). Basispfad `/Fitnessapp/` in Vite, Router, Manifest und Bildpfaden; `404.html` als SPA-Fallback; `.github/workflows/deploy.yml` deployt bei jedem Push auf `main` (ca. 1 min). GitHub CLI: `C:\Program Files\GitHub CLI\gh.exe` (evtl. nicht im PATH), angemeldet als `rene-777`. Deployment abwarten mit `gh run watch`. Lokale Entwicklung: `http://localhost:5173/Fitnessapp/`.

## Nächste Schritte

- **Beim nächsten Kontakt fragen:** Hat der Knopf „Ausgefallene Wochen pausieren“ funktioniert (Woche 11 ab 21.12.)? Wie verlief Woche 11 (Muskelkater, Knie nach den Läufen, HRV)? Was machen rechte Schulter und rechter Ellenbogen nach der Pause (in der Nachricht vom 20.12. nicht erwähnt)?
- **Pulsanzeige klären:** Handzählung nach dem Lauf gegen den Armgurt (steht in den Lauf-Einheiten als Hinweis, Werte in der Bemerkung) und Screenshot „Diagramme“ aus Garmin Connect (Puls und Schrittfrequenz im Verlauf). Stimmt der Gurt, liegt Zone 2 bei etwa 6,5–7 km/h oder Gehen mit Steigung; dann Tempo-Angaben in `plan.ts` (`treadmill()`-Texte) anpassen. Stimmt er nicht: Gurt fester/anders tragen oder Brustgurt.
- **Nach Woche 12 Export auswerten:** Lasten gegen den Stand vor der Pause, Dauer, Rundenwerte der Burpee-Intervalle, Laufdaten (Distanz, Ø Puls, Bemerkungen). Danach Wochen 13/14 prüfen (Obergrenzen) und **Woche 15 (Challenge) ausarbeiten:** Accumulator, Pull-Ups, Rudern und Kniebeuge sicher; Schrägdrücken-5RM und Dips-Max nur bei ruhiger Schulter. Mobility-Check gehört in Woche 15.
- **Laufband weiter einbauen (offen):** ob ein zweiter fester Lauf pro Woche gewünscht ist (bisher Samstag optional als freies Training), Steigung des TX90 für kniefreundliches Gehen, Lauf-Benchmark (z. B. 12-Minuten-Lauf auf dem Band) für Block 4.
- **Mobility-Check aus Woche 8 ist offen;** nicht drängen, der nächste steht in Woche 15 an.
- **Fotos:** nächster Termin Montag der Woche 16 (mit den drei Pausen der 25.01.2027). Fragen, ob „Nach Block 2“ am Handy als erledigt erscheint.
- **Seilverlängerung der Kabel-Kniebeuge:** der User verlängert weiter (Bandschlinge oder Kette statt vieler Karabiner; Ziel: in der tiefen Hocke liegen die Griffe auf Schulterhöhe und der Block liegt gerade noch auf). Wenn die Lösung steht, `exercises.ts` (`equipment`, `setup`, `tips`) und `Uebungsbibliothek.md` nachziehen.
- **Später, noch nicht beauftragt:** Kurzversionen der Einheiten (30 min), Autoregulation bei Knie ≥ 4 (bisher nur Hinweis im Kurz-Check), Cloud-Sync, Polar-Import per Datei, Vorlaufdauer des 3-2-1 je Übung einstellbar.

## Offene Punkte und bekannte Kleinigkeiten

- Urheberrecht: Herstellerfotos und die ältere Anleitung (`docs/BioForce-Bedienungsanleitung.pdf`) liegen im öffentlichen Repo. Dem User wurde angeboten, die PDF aus dem Repo zu nehmen; Entscheidung steht aus. Vor dem Entfernen fragen.
- Untergrenze der Skala: 5 lb angenommen; falls es eine Raste bei 2,5 lb gibt, `BF_MIN_LB` in `bioforce.ts` anpassen.
- Face Pulls und Pallof Press haben keine eigene Herstellerübung; Face Pulls zeigen das Foto von Nr. 68 (Delta-Rudern), Pallof Press Start und Rollen von Nr. 108.
- Bei liegenden Beinübungen (Nr. 19–26) gibt es nur ein Foto (kein „Ende“). Diese Übungen sind im Plan nicht enthalten.
- Die `confirm()`-Dialoge („Einheit verlassen?“, „Einheit beenden?“, „Training löschen?“) sind noch Browser-Dialoge; bei Bedarf durch eigene ersetzen.
- GitHub Actions warnt, dass `actions/checkout@v4`, `setup-node@v4` und `upload-artifact@v4` auf Node 20 zielen (läuft weiter, erzwungen auf Node 24); irgendwann die Versionen in `deploy.yml` anheben.
- Das Datum eines geführten Trainings ist der Tag des Kurz-Checks, nicht das Plan-Datum; `findWorkout()` fällt ohne Treffer für das Datum auf das jüngste Training derselben Einheit zurück; eine Einheit lässt sich also nicht zweimal an verschiedenen Tagen führen, ohne das alte Training zu löschen. Bisher gewollt.
- Im Dev-Browser (Browser-Pane) liegen alte Test-Trainings vom 22.09. und 23.09. sowie ein leeres freies Training vom 18.09.; betrifft nur die lokale Entwicklungsdatenbank.
- Freie Einträge vor dem Planstart (Woche 0) erscheinen in „Sätze pro Muskelgruppe“ nicht, weil die Wochenansicht bei Woche 1 beginnt; Verlauf und Bestwerte zeigen sie trotzdem.
