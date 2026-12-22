# Feature Specification: Feedback Theresa (Testrunde 1)

**Feature Branch**: `005-feedback-theresa`

**Created**: 2026-12-22

**Status**: Approved (Theresa über Dennis, 2026-12-22)

**Input**: Theresas Anmerkungen aus dem Test der Vorschau, weitergegeben von Dennis. Weitere Punkte aus ihrer Testrunde werden hier als neue User Stories ergänzt.

## User Stories

### US1 – Adresse aus der Fußzeile (P1)

„Wir nehmen die Adresse komplett runter."

**Acceptance**: Die Fußzeile aller Seiten zeigt unter CONTACT nur noch die E-Mail-Adresse. Atelierhaus, Bundesplatz 17 und 10715 Berlin stehen dort nicht mehr.

### US2 – Reihenfolge auf der About-Seite (P1)

„Wir tauschen: 01 Two Practices, … / 02 Studio Theresa Lou."

**Acceptance**: Auf `about.html` steht zuerst „01 Two practices, one perspective", danach „02 Studio Theresa Lou". Die Texte bleiben unverändert.

## Requirements

- **FR-001**: Die Adresse wird aus der Fußzeile aller 27 HTML-Seiten entfernt.
- **FR-002**: Impressum und Datenschutzerklärung behalten die Anschrift. § 5 DDG verlangt im Impressum eine ladungsfähige Anschrift, Art. 13 DSGVO verlangt die Kontaktdaten der Verantwortlichen.
- **FR-003**: Die Abschnitte der About-Seite tauschen Reihenfolge und Nummerierung.

## Success Criteria

- **SC-001**: `grep Bundesplatz` findet die Adresse nur noch in `imprint.html` und `privacy.html`.
- **SC-002**: CI grün, Sichtprüfung About und Fußzeile mobil.
