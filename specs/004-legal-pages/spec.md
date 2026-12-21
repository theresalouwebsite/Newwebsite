# Feature Specification: Impressum und Datenschutzerklärung

**Feature Branch**: `004-legal-pages`

**Created**: 2026-12-21

**Status**: Umgesetzt, wartet auf Prüfung und Freigabe durch Theresa

**Input**: Dennis, 2026-12-21: Impressum und Datenschutz nach bestem Wissen und aktueller Rechtslage anlegen; Theresa prüft und gibt frei. Vorlage: Theresas bisheriges englisches Impressum (Anschrift, Copyright, Disclaimer).

## Rechtsgrundlagen (Stand Dezember 2026)

- Impressum nach **§ 5 DDG** (das TMG gilt seit 14.05.2024 nicht mehr; Verweise auf „§ 5 TMG“ werden ersetzt).
- Kein Link zur EU-OS-Plattform mehr (Plattform am 20.07.2025 eingestellt).
- Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV (vorsorglich, da Newsletter/redaktionelle Texte).
- Datenschutzerklärung nach Art. 13 DSGVO; Einwilligung für Endgerätezugriff nach § 25 TDDDG.

## Anforderungen

- **FR-001** `imprint.html`: Name (Theresa Schraft, Künstlername Theresa Lou), ladungsfähige Anschrift, E-Mail, Telefon, Verantwortliche nach § 18 Abs. 2 MStV, Haftung für Inhalte und Links, Urheberrecht (aus Theresas Vorlage), Bildnachweise.
- **FR-002** USt-IdNr. nur, falls vorhanden: als sichtbares TODO markiert, bis Theresa es klärt.
- **FR-003** `privacy.html` deckt alle tatsächlich eingesetzten Dienste ab: GitHub Pages (Hosting, Server-Logs), lokale Schriften, Speicherung der Cookie-Wahl (localStorage), Kontakt per E-Mail, Brevo (Newsletter, Double-Opt-in), Google Analytics 4 und Meta Pixel (nur mit Einwilligung), Links zu Instagram/LinkedIn/Pinterest (keine Plugins), Betroffenenrechte, Aufsichtsbehörde Berlin.
- **FR-004** Sprache Englisch wie die übrige Website. Keine TODO-Platzhalter außer FR-002.
- **FR-005** Seiten bleiben `noindex`; Layout, Header, Footer unverändert. CI (html-validate, lychee) grün.

## Nicht im Umfang

- Rechtsverbindliche Prüfung (macht Theresa bzw. ggf. Anwalt).
- Änderungen am Cookie-Banner oder an den Tracking-Skripten.

## Offene Punkte für Theresa

- USt-IdNr. vorhanden? Falls ja, eintragen; falls nein, Zeile löschen.
- Telefonnummer im Impressum gewünscht? (Ein zweiter schneller Kontaktweg neben E-Mail wird empfohlen.)
- E-Mail-Anbieter ist in der Erklärung bewusst nicht namentlich genannt (aktuell one.com, Wechsel zu iCloud/Apple geplant). Wer ihn nennen will: nach dem Wechsel in Abschnitt 6 ergänzen.
- Bei Livegang auf theresalou.com: Stand-Datum der Datenschutzerklärung prüfen.
