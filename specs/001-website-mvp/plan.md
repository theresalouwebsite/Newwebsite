# Implementation Plan: Website-MVP Theresa Lou

**Branch**: `001-website-mvp` | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-website-mvp/spec.md`

## Summary

Statische Portfolio-Website nach Entwurf v4: reines HTML/CSS, eine Datei pro Seite/Projekt,
eine gemeinsame CSS- und eine kleine JS-Datei für Komfortfunktionen (Kopfzeilenfarbe,
Raster-Blättern, horizontale Projektstrecke, Menü schließen, Newsletter). Hosting auf GitHub
Pages direkt aus `main`, ohne Build. Der Entwurf (eine Datei mit Radio-Button-„Seiten") wird in
echte Einzelseiten zerlegt; eingebettete Bilder werden durch optimierte Bilddateien ersetzt.

## Technical Context

**Language/Version**: HTML5, CSS3, Vanilla JavaScript (ES2017, ohne Module/Transpiler)

**Primary Dependencies**: keine. Schrift Manrope selbst gehostet (WOFF2, SIL OFL).
Extern: Brevo (Newsletter-Formular-Endpunkt); Google Analytics 4 (gtag.js) und Meta Pixel (fbevents.js), beide nur nach Einwilligung.

**Storage**: Dateien im Repo (HTML, Bilder). Keine Datenbank.

**Testing**: manuell per Checkliste (quickstart.md) in Safari/Chrome/Firefox, Handy + Desktop;
Lighthouse für Accessibility/Performance; Linkprüfung.

**Target Platform**: aktuelle Browser (letzte 2 Versionen Safari iOS/macOS, Chrome, Firefox, Edge)

**Project Type**: statische Website

**Performance Goals**: Titelbild < 2,5 s (LCP) mobil; Bilder je ca. 150–400 KB

**Constraints**: kein Build-Schritt, keine npm-Pakete, ohne JavaScript benutzbar, DSGVO/TDDDG (Tracking erst nach Einwilligung)

**Scale/Scope**: ca. 18 Seiten (Start, About, Contact, Imprint, Privacy, 12 Projekte, 404), ca. 60 Bilder + 1 Video

## Constitution Check

| Prinzip | Erfüllt | Anmerkung |
|---|---|---|
| I. Einfachheit (kein Framework/Build) | ✅ | Reines HTML/CSS, eine JS-Datei |
| II. Eine Datei pro Seite | ✅ | `projects/<name>.html` pro Projekt; Raster auf `index.html` von Hand |
| III. Entwurf v4 als Vorlage | ✅ | CSS aus v4 übernommen, Variante „4 Ecken", Rosa |
| IV. Bilder schnell | ✅ | WebP/JPEG in 2 Größen, lazy, width/height gesetzt |
| V. Zugänglich, responsiv | ✅ | Echte Links statt Radio-Labels, Alt-Texte, ohne JS lesbar |
| Tracking nur mit Einwilligung (v1.1.0) | ✅ | GA4 + Meta Pixel erst nach „Accept"; Schrift lokal; Brevo nur beim Absenden |
| Impressum/Datenschutz | ✅ | Eigene Seiten |

Nach Phase 1 erneut geprüft: keine Verstöße.

## Project Structure

### Documentation (this feature)

```text
specs/001-website-mvp/
├── spec.md
├── plan.md          # diese Datei
├── research.md      # Entscheidungen
├── data-model.md    # Projekt-Aufbau
├── quickstart.md    # lokal ansehen + Prüfcheckliste
├── contracts/
│   └── pages-and-forms.md
└── tasks.md         # folgt mit /speckit-tasks
```

### Source Code (repository root)

```text
index.html                 # Start: Titelbild + Projektraster
about.html
contact.html
imprint.html
privacy.html
404.html
projects/
  dior-beauty.html         # Vorlage für alle Projektseiten
  amber-hours.html … leather-and-light.html
assets/
  css/style.css            # alle Styles (aus Entwurf v4)
  js/main.js               # Komfortfunktionen, optional
  js/consent.js            # Cookie-Banner, lädt GA4 + Meta Pixel nach Einwilligung
  fonts/manrope-*.woff2
  img/
    logo-black.svg, logo-white.svg, stamp.png, newsletter-dot.png
    home/hero-mobile.webp, hero-desktop.webp
    about/portrait.webp
    projects/<projekt>/01.webp, 01-small.webp, …
  video/motion.mp4
CNAME                      # theresalou.com (sobald Domain steht)
README.md                  # Anleitung „Neues Projekt hinzufügen" (FR-018)
```

**Structure Decision**: Flache statische Struktur, Projekte im Ordner `projects/`, alle
Medien unter `assets/`. Keine Templates oder Includes: Kopfzeile und Footer stehen in jeder
Datei (bewusst wiederholt, Prinzip I/II); Änderungen daran per Suchen & Ersetzen.

## Complexity Tracking

| Abweichung | Warum nötig | Einfachere Alternative verworfen, weil |
|---|---|---|
| Kopf/Footer in jeder Datei dupliziert | Kein Build/Include erlaubt | JS-Include bräche „ohne JS lesbar" und Prinzip II |
