# Theresa Lou Website – Constitution

## Core Principles

### I. Einfachheit zuerst (NICHT VERHANDELBAR)
Die Seite besteht aus reinem HTML, CSS und nur wo nötig Vanilla-JavaScript. Kein Framework,
kein Static-Site-Generator (kein Jekyll), kein Build-Schritt, keine npm-Abhängigkeiten.
Jede Datei muss für jemanden mit Grundkenntnissen lesbar und von Hand änderbar sein.
Begründung: Dennis pflegt die Seite, später auch Theresa; Basics statt Technik-Stack.

### II. Eine Datei pro Seite
Jede Seite und jedes Projekt ist eine eigene HTML-Datei. Gemeinsames Aussehen kommt aus einer
zentralen CSS-Datei. Ein neues Projekt entsteht durch Kopieren einer bestehenden Projektseite,
Tauschen von Text und Bildern und einen Link auf der Übersicht. Keine Inhalte aus JSON oder per
JavaScript erzeugen.

### III. Entwurf v4 ist die Design-Vorlage
Layout, Typografie, Farben und Seitenstruktur folgen dem abgestimmten Entwurf
`2026-12-10_Theresa-Lou_Website-Entwurf-v4.html` (enthält Theresas Feedback). Abweichungen nur
mit Zustimmung von Dennis/Theresa.

### IV. Bilder zuerst, aber schnell
Es ist ein Foto-Portfolio: Bilder in guter Qualität, aber web-optimiert (passende Größe, moderne
Formate wie WebP/JPEG, `loading="lazy"` unterhalb des sichtbaren Bereichs, Breite/Höhe gesetzt).
Keine eingebetteten Base64-Bilder.

### V. Zugänglich und responsiv
Semantisches HTML, Alt-Texte für alle Bilder, Tastaturbedienung, ausreichender Kontrast.
Die Seite funktioniert auf Handy, Tablet und Desktop und bleibt ohne JavaScript lesbar.

## Technische Rahmenbedingungen

- Hosting: GitHub Pages aus dem Repo `theresalouwebsite/newwebsite`, direkt aus dem Branch, ohne Build.
- Domain: über INWX, per CNAME/DNS auf GitHub Pages; HTTPS erzwungen.
- Tracking nur wie ausdrücklich entschieden: Google Analytics 4 und Meta Pixel (Entscheidung 2026-12-21).
  Beide laden erst nach aktiver Einwilligung im Cookie-Banner (TDDDG/DSGVO); Ablehnen ist gleich
  einfach wie Zustimmen, die Einwilligung ist jederzeit im Footer widerrufbar. Weitere Drittanbieter
  nur nach neuer Entscheidung.
- Impressum und Datenschutzerklärung sind Pflicht (deutsches Recht).
- Prüfung vor jeder Veröffentlichung: Seite lokal im Browser öffnen, Links und Bilder prüfen,
  mobile Ansicht prüfen.

## Arbeitsweise

- Vorgehen nach Spec Kit: specify → plan → tasks → implement; Dennis prüft jedes Ergebnis.
- Änderungen über Pull Requests; Dennis gibt frei und merged.

## Governance

Diese Constitution hat Vorrang vor anderen Vorgaben im Repo. Änderungen nur nach Absprache mit
Dennis, mit Versionserhöhung (MAJOR: Prinzip entfernt/neu definiert, MINOR: neues Prinzip/Abschnitt,
PATCH: Formulierung). Jeder Plan prüft die Prinzipien; zusätzliche Komplexität muss begründet werden.

**Version**: 1.1.0 | **Ratified**: 2026-12-21 | **Last Amended**: 2026-12-21
