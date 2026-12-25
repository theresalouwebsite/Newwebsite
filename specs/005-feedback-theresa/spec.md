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

## Testrunde 1 – Mail vom 23.12.2026

Quelle: Theresas Mail „Re: YOUR NEW WEBSITE IS HERE" vom 23.12.2026.

### US3 – Kontakt per WhatsApp (P1)
Die Telefonnummer auf der Kontaktseite öffnet WhatsApp (`https://wa.me/4915758522176`) statt FaceTime oder eines Anrufs. Im Impressum bleibt `tel:`.

### US4 – Pinterest-Link (P1)
Alle Seiten verlinken auf `https://de.pinterest.com/studiotheresalou/`.

### US5 – Menü ohne „Home" (P1)
Das mobile Menü zeigt nur Work, About und Contact. Das Logo führt zur Startseite.

### US6 – Schrift in den Ecken fett (P1)
Menüpunkte (Desktop und mobil) und die Texte in den unteren Ecken stehen in Manrope Bold (700).

### US7 – Projektvorschauen scharf (P1)
Die Bilder in den Projektreihen der Startseite sind auf Retina- und großen Bildschirmen nicht mehr pixelig (`srcset` mit 800 px und 1600 px).

### US8 – Newsletter-Feld zoomt nicht (P1)
Auf dem iPhone zoomt die Seite beim Antippen des E-Mail-Felds nicht mehr hinein (Schriftgröße 16 px).

### US9 – Link-Vorschau pro Projekt (P2)
Wird der Link zu einem Projekt geteilt, zeigt die Vorschau dessen erstes Bild (`og.jpg` pro Projekt, absolute URL). Die Startseite behält vorerst das Titelbild.

### US10 – Fehlerseite auf der Vorschau (P2)
Die 404-Seite ist auch unter `…/Newwebsite/` korrekt gestaltet.

### US11 – Impressum und Datenschutz in Theresas Fassung (P1)
Beide Seiten übernehmen die Texte aus Theresas Anhängen `IMPRINT_Text.rtf` und `Privacy Policy_Text.rtf`.

### Offene Punkte (noch nicht umgesetzt)
- **Logo mittig und größer** (Desktop und mobil, „größer und dicker"). Entschieden (Dennis, 25.12.): ja, ersetzt die Entscheidung vom 21.12. Umsetzung, sobald Theresa die neue Logo-Datei liefert.
- **Titelbild Desktop**: erledigt (US12).
- **Vorschaubild der Startseite**: erledigt (US12).
- **Projektvorschau mit allen Bildern**: erledigt (US13).
- **Brevo-Gesellschaft** im Datenschutz (Abschnitt 6): Brevo GmbH, Berlin (kostenloses Konto, keine Rechnung; laut deutscher Datenschutzerklärung und Impressum von Brevo, 25.12.). Öffnungs- und Klick-Tracking in Brevo prüfen.
- **GA4 und Meta Pixel**: nach dem Launch (Dennis, 25.12.). Bis dahin keine IDs, kein Banner. Brevo braucht keinen Banner (kein Skript, kein Cookie).
- **Abmeldelink** in Brevo-Mails zeigt eine Brevo-Domain (optional, eigene Tracking-Domain nur in höheren Brevo-Tarifen).
- **Newsletter-Bestätigung auf dem Handy kam nicht an**: Wahrscheinlich war die Adresse schon eingetragen; dann schickt Brevo keine neue Mail. Mit neuer Adresse testen.

## Entscheidungen Dennis, 25.12.2026

### US12 – Neues Titelbild Desktop und Link-Vorschau (P1)
Desktop-Titelbild ist `260622_KIM_0301.jpg` (Frau schwimmt in blauem Wasser, kariertes Kleid), als `hero-desktop.webp` (2300 px). Dasselbe Bild ist die Link-Vorschau der Startseite (`assets/img/home/og.jpg`). Weiße Schrift ist auf dem neuen Bild gut lesbar. Mobil bleibt das bisherige Bild.

### US13 – Alle Bilder in den Projektreihen (P1)
Die Reihen auf der Startseite zeigen alle Bilder eines Projekts (bisher höchstens 6).

### US14 – Datenschutz ohne GA4/Meta bis zum Tracking-Start (P1)
Solange GA4 und Meta Pixel nicht laufen, entfallen in der Datenschutzerklärung die Abschnitte „Storage of your cookie preferences" und „Analytics and marketing". Die übrigen Abschnitte sind neu nummeriert (1–9). Der Link „Cookie settings" ist aus dem Footer entfernt. `consent.js` und der Banner-Code bleiben im Projekt. Beim Tracking-Start kommen beide Abschnitte und der Link aus diesem Commit zurück (git history).
