# Tasks: Website-MVP Theresa Lou

**Input**: Design documents from `specs/001-website-mvp/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/pages-and-forms.md, quickstart.md
**Tests**: Keine Unit-Tests (statische Seite). Qualitätssicherung über CI (HTML-Validierung, Linkprüfung) und die Prüfcheckliste in `quickstart.md`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: parallel möglich (andere Datei, keine Abhängigkeit)
- **[Story]**: zugehörige User Story (US1–US8 aus spec.md)
- Pfade relativ zur Repo-Wurzel

---

## Phase 1: Setup

- [x] T001 Ordnerstruktur laut plan.md anlegen: `assets/css/`, `assets/js/`, `assets/fonts/`, `assets/img/home/`, `assets/img/about/`, `projects/`
- [x] T002 [P] Manrope 400/500/600/700 als WOFF2 nach `assets/fonts/` legen, inkl. `assets/fonts/OFL.txt` (Lizenz)
- [x] T003 [P] `.gitignore` (`.DS_Store`) und `.nojekyll` anlegen (GitHub Pages ohne Jekyll ausliefern)
- [x] T004 [P] CI `.github/workflows/check.yml`: HTML-Validierung (html-validate) und interne Linkprüfung (lychee, offline) bei jedem PR – Grundlage für „grün" vor dem Merge

---

## Phase 2: Foundational (blockiert alle Stories)

- [x] T005 `assets/css/style.css` aus Entwurf v4 übernehmen: Variablen (Hintergrund #F4F1EC, Contact #FFFFFF), `@font-face` lokal, Typografie, Kopfzeile „4 Ecken", Raster, Story, About, Contact, Footer, Newsletter, Breakpoint 900 px, `prefers-reduced-motion`; Entwurfs-Umschalter, Variante „Logo mittig" und Creme entfernen (FR-002, FR-003, FR-004, FR-016)
- [x] T006 Seitengerüst (statt `_template.html`: jede bestehende Seite dient als Kopiervorlage, siehe README): `<head>` (Meta, Titel, Beschreibung, Open Graph, Favicon aus `assets/img/brand/`), Kopfzeile mit echten Links (Logo SVG schwarz/weiß), Mobil-Menü per `#menu`/`:target`, Footer mit Navigation, Contact, Follow, Legal inkl. „Cookie settings", Stempel, Copyright (FR-001, FR-011, FR-012, FR-015, FR-017)
- [x] T007 `assets/js/main.js` Grundgerüst: Kopfzeile hell/dunkel über dem Titelbild, Menü schließen, Fußzeilen-Ausblendung der festen Texte (US1 AS2, US5 AS5); Seite muss ohne JS funktionieren
- [x] T008 [P] Favicon/Touch-Icon aus `assets/img/brand/emblem-black.svg` erzeugen (`assets/img/brand/favicon.svg`, `apple-touch-icon.png`)

**Checkpoint**: Vorlage + CSS stehen, jede Seite kann daraus kopiert werden.

---

## Phase 3: US5 – Navigation und Footer (P1) 🎯

**Ziel**: Jede Seite auf Handy und Desktop erreichbar. **Test**: Menü, Kopfzeile und Footer auf allen Seiten.

- [x] T009 [US5] Mobil-Menü (Home, Work, About, Contact) testen und Schließen-Verhalten feinjustieren in `assets/css/style.css`, `assets/js/main.js`
- [x] T010 [US5] „Work" verlinkt auf `/#work`; Desktop-Navigation sichtbar ab 900 px

---

## Phase 4: US1 – Arbeiten entdecken (P1) 🎯 MVP

**Ziel**: Startseite mit Titelbild und Raster der 18 Projekte. **Test**: quickstart.md Punkte 1–2.

- [x] T011 [US1] Titelbild auswählen (vorläufig: „Anzeigebild Website" aus We Belong to the Sea; Dennis bestätigt) und als `assets/img/home/hero-mobile.webp` / `hero-desktop.webp` ablegen
- [x] T012 [US1] `index.html` aus `_template.html`: Titelbild (`fetchpriority="high"`), Tagline und E-Mail unten, `<section id="work">` mit 18 Rasterfeldern in Reihenfolge laut `assets/img/projects/PROJECTS.md`; je Feld Bilder mit `srcset` (small/groß), `width`/`height`, `loading="lazy"`, Name unten links, Link auf `projects/<slug>.html` (data-model.md Projekt.slug, Projekt.Name, Projekt.Reihenfolge)
- [x] T013 [US1] Raster-Blättern in `assets/js/main.js`: Pfeile, Zähler „n / m", „View story →" am Ende; Scroll-Snap in CSS (FR-006)
- [x] T014 [US1] Edge Cases: 1-Bild-Projekte ohne Zähler/Pfeile, Kürzen langer Namen, E-Mail < 360 px ausblenden

---

## Phase 5: US2 – Projekt ansehen (P1)

**Ziel**: 18 Projektseiten nach der Dior-Vorlage. **Test**: quickstart.md Punkt 3.

- [x] T015 [US2] Vorlage `projects/dior-beauty.html`: Credits (aus PROJECTS.md), Bildstrecke mobil vertikal / Desktop horizontal, „← Work", „Next story →", Fortschrittslinie (FR-008, data-model.md Projekt.Credits, Projekt.Medien)
- [x] T016 [US2] Horizontale Strecke in `assets/js/main.js`: Mausrad seitlich, Pfeiltasten, Fortschritt
- [x] T017 [P] [US2] `projects/we-belong-to-the-sea.html`
- [x] T018 [P] [US2] `projects/neubau-solar-orange.html`
- [x] T019 [P] [US2] `projects/la-bruket.html`
- [x] T020 [P] [US2] `projects/venus.html`
- [x] T021 [P] [US2] `projects/mimi-arok.html`
- [x] T022 [P] [US2] `projects/come-with-me.html`
- [x] T023 [P] [US2] `projects/skin.html`
- [x] T024 [P] [US2] `projects/dania-macias.html`
- [x] T025 [P] [US2] `projects/frau-gretel.html`
- [x] T026 [P] [US2] `projects/solopreneur.html`
- [x] T027 [P] [US2] `projects/lotte.html`
- [x] T028 [P] [US2] `projects/at-the-lake.html`
- [x] T029 [P] [US2] `projects/lydia-amasko.html`
- [x] T030 [P] [US2] `projects/ada-and-awa.html`
- [x] T031 [P] [US2] `projects/jean-baptiste.html`
- [x] T032 [P] [US2] `projects/neeka.html`
- [x] T033 [P] [US2] `projects/gucci-beauty.html` (Credits-Platzhalter)
- [x] T034 [US2] „Next story →" aller Seiten gemäß Rasterreihenfolge prüfen (letzte → erste)
- [ ] T035 [US2] Alt-Texte für alle Projektbilder schreiben (FR-014) – derzeit einheitlich „Name – image n of m", beschreibende Texte folgen

---

## Phase 6: US6 – Rechtliches (P1)

- [x] T036 [P] [US6] `imprint.html` mit Rahmen und Platzhaltertext (Inhalt liefert Dennis/Theresa)
- [x] T037 [P] [US6] `privacy.html` mit Rahmen; Abschnitte für Hosting (GitHub Pages), Brevo, Google Analytics 4, Meta Pixel als Platzhalter
- [x] T038 [P] [US6] `404.html` im Seitenstil

---

## Phase 7: US3 – About (P2)

- [x] T039 [US3] Portrait aus CI (`20261010_Portraits Theresa_135…`, © Victoria Kaempfe) als `assets/img/about/portrait.webp` aufbereiten
- [x] T040 [US3] `about.html`: Intro (Bild/Text), Clients & Publications, Latest projects (3 neueste, verlinkt), Newsletter-Block statt Footer-Newsletter (FR-009)

---

## Phase 8: US4 – Kontakt (P2)

- [x] T041 [US4] `contact.html` auf Weiß: CONTACT, Theresa Lou, E-Mail, Telefon +49 157 585 22 176, Instagram (FR-010)

---

## Phase 9: US8 – Einwilligung, GA4, Meta Pixel (P2)

- [x] T042 [US8] `assets/js/consent.js`: Banner (Accept/Decline gleichwertig), Speicherung `tl-consent`, „Cookie settings" öffnet erneut, bei Widerruf Cookies löschen (FR-019, research.md §9)
- [ ] T043 (Code fertig, IDs fehlen) [US8] Nach Einwilligung GA4 (`G-…`) und Meta Pixel (ID) nachladen; IDs als Konstanten oben in `consent.js` – **wartet auf IDs von Dennis**
- [x] T044 [US8] Banner-Styles in `assets/css/style.css`; in alle Seiten einbinden

---

## Phase 10: Newsletter (FR-013, Teil von US3/US5)

- [ ] T045 (Code fertig, Brevo-URL fehlt) Newsletter-Formular im Footer und auf About an Brevo-Formular-URL anbinden, `fetch` mit Erfolgs-/Fehlermeldung, Double-Opt-in-Hinweis (contracts/pages-and-forms.md) – **wartet auf Brevo-Formular-URL von Dennis**

---

## Phase 11: US7 – Pflege (P2)

- [x] T046 [US7] `README.md`: Seite lokal ansehen, neues Projekt hinzufügen (Bilder vorbereiten mit Squoosh/`sips`, Seite kopieren, Rastereintrag, Next-Story-Kette), Veröffentlichen per PR (FR-018)

---

## Phase 12: Polish & Livegang

- [x] T047 Prüfcheckliste `quickstart.md` komplett durchgehen (Handy + Desktop, ohne JS)
- [x] T048 Lighthouse: Accessibility ≥ 90, LCP mobil < 2,5 s (SC-002, SC-005); Befunde beheben
- [ ] T049 GitHub Pages aktivieren (Branch `main`, Ordner `/`)
- [ ] T050 `CNAME` mit `theresalou.com`; DNS-Anleitung für INWX an Dennis; „Enforce HTTPS" – **wartet auf Domain**

---

## Dependencies & Reihenfolge

- Phase 1 → Phase 2 → alle Stories.
- US5 (Navigation) zuerst, dann US1 + US2 (Kern), dann US6, US3, US4, US8, Newsletter, US7, Polish.
- T015/T016 (Dior-Vorlage) vor T017–T033; T017–T033 untereinander parallel.
- Blockiert durch Dennis: T011 (Titelbild-Auswahl), T043 (GA4/Pixel-IDs), T045 (Brevo-URL), T050 (Domain).

## Parallel-Beispiele

- Nach T016: T017–T033 gleichzeitig (je eigene Datei).
- T036, T037, T038 gleichzeitig.

## Implementation Strategy

1. **MVP**: Phase 1–5 (Startseite + Projektseiten) → Vorschau auf GitHub Pages, Dennis/Theresa prüfen.
2. Danach Rechtliches, About, Kontakt, Einwilligung, Newsletter.
3. Livegang erst mit Impressum, Datenschutz und Domain.
4. Arbeit in kleinen PRs je Phase; Merge, wenn CI grün und Checkliste geprüft.
