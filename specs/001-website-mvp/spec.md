# Feature Specification: Website-MVP Theresa Lou

**Feature Branch**: `001-website-mvp`

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Portfolio-Website für Theresa Lou (Photographer & Art Director, Berlin) auf Basis von Entwurf v4 (`2026-12-10_Theresa-Lou_Website-Entwurf-v4.html`, enthält Theresas Feedback)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 – Arbeiten entdecken (Priority: P1)

Eine Besucherin (z. B. Art Buyer, Agentur, Magazin) öffnet die Startseite, sieht ein formatfüllendes
Titelbild und darunter ein Raster mit Theresas Projekten. Bei Projekten mit mehreren Bildern kann sie
direkt im Raster durch die Bilder blättern und gelangt per Klick zur Projektseite.

**Why this priority**: Das Portfolio ist der Kern der Seite; ohne Arbeiten keine Anfragen.

**Independent Test**: Startseite öffnen, Raster durchsehen, in einem Projekt blättern, Projektseite öffnen.

**Acceptance Scenarios**:

1. **Given** die Startseite, **When** sie geladen ist, **Then** füllt das Titelbild den Bildschirm, Logo und Menü stehen hell auf dem Foto, unten links steht „Photography & Art Direction", unten rechts die E-Mail-Adresse.
2. **Given** die Besucherin scrollt am Titelbild vorbei, **When** der helle Hintergrund erreicht ist, **Then** wechseln Logo und Navigation auf Schwarz.
3. **Given** das Projektraster, **When** es angezeigt wird, **Then** erscheint es auf dem Handy einspaltig und auf dem Desktop dreispaltig mit schmalem Abstand; jedes Feld zeigt das Bild (Format 4:5) und unten links den Projektnamen.
4. **Given** ein Projekt mit mehreren Bildern, **When** die Besucherin wischt (Handy) oder die Pfeile nutzt (Desktop, bei Hover sichtbar), **Then** wechselt das Bild, ein Zähler „1 / 7" zeigt die Position, und nach dem letzten Bild erscheint „View story →", das zur Projektseite führt.
5. **Given** ein Feld im Raster, **When** es angeklickt wird, **Then** öffnet sich die zugehörige Projektseite.
6. **Given** ein Video-Projekt, **When** das Raster sichtbar ist, **Then** läuft das Video stumm in Schleife.

---

### User Story 2 – Projekt ansehen (Story-Seite) (Priority: P1)

Die Besucherin öffnet ein Projekt (Vorlage: Dior Beauty – Cuir Saddle) und sieht Credits sowie alle
Bilder des Projekts als Bildstrecke.

**Why this priority**: Projektseiten zeigen die Arbeit in voller Tiefe und sind die Vorlage für jedes weitere Projekt.

**Independent Test**: Projektseite direkt aufrufen, Bilder durchsehen, zurück zur Übersicht und zum nächsten Projekt.

**Acceptance Scenarios**:

1. **Given** die Projektseite auf dem Handy, **When** sie geladen ist, **Then** stehen oben die Credits (z. B. „for DIOR Perfume / CUIR SADDLE / with Artist Hanna Goldfisch / Brand Collaboration / Berlin, 2026"), darunter die Bilder untereinander, am Ende „← Work" und „Next story →".
2. **Given** die Projektseite auf dem Desktop, **When** sie geladen ist, **Then** laufen Credits und Bilder als horizontale Strecke in voller Höhe; Mausrad und Pfeiltasten bewegen die Strecke seitlich, eine Fortschrittslinie zeigt die Position, die Leiste unten zeigt „← Work" und „Next story →".
3. **Given** das Ende der Strecke, **When** die Besucherin „Next story →" wählt, **Then** öffnet sich das nächste Projekt in der Reihenfolge der Startseite.
4. **Given** eine Projektseite, **When** sie direkt per URL aufgerufen wird, **Then** funktioniert sie eigenständig (eigene Adresse, teilbar).

---

### User Story 3 – Über Theresa erfahren (Priority: P2)

Die Besucherin öffnet „About" und liest über das Studio, sieht Kunden/Publikationen und die neuesten Projekte.

**Why this priority**: Schafft Vertrauen und Einordnung, ist aber zweitrangig gegenüber den Arbeiten.

**Independent Test**: About-Seite öffnen und alle Abschnitte prüfen.

**Acceptance Scenarios**:

1. **Given** die About-Seite, **When** sie geladen ist, **Then** zeigt sie ein Schwarzweiß-Portrait, die Überschrift „About" und die Abschnitte „01 Studio Theresa Lou" und „02 Two practices, one perspective" mit den Texten aus Entwurf v4; auf dem Desktop Bild links (ca. 40 %) und Text rechts.
2. **Given** die About-Seite, **When** weiter gescrollt wird, **Then** folgen nach einer Linie „Selected clients & publications" (Dior Beauty, Sézane, L:A Bruket, Samsøe Samsøe, Tekla Fabrics, Photo Vogue, Sleek Magazine, Cake Magazine, The Forumist, Lotte × Sony Music) und „Latest projects" mit drei Projekten (Bild, Name, Kategorie), die zu den Projektseiten führen.
3. **Given** die About-Seite, **When** das Ende erreicht ist, **Then** steht dort der Newsletter-Block mit Stempel, und der Footer zeigt keinen zweiten Newsletter-Block.

---

### User Story 4 – Kontakt aufnehmen (Priority: P2)

Die Besucherin möchte Theresa erreichen.

**Why this priority**: Anfragen sind das Ziel der Seite; Kontaktdaten sind zusätzlich im Footer und auf der Startseite.

**Independent Test**: Kontaktseite öffnen, E-Mail-, Telefon- und Instagram-Link auslösen.

**Acceptance Scenarios**:

1. **Given** die Kontaktseite, **When** sie geladen ist, **Then** steht mittig auf weißem Hintergrund groß und gesperrt „CONTACT", darunter „Theresa Lou", die E-Mail studio@theresalou.com, die Telefonnummer und @studio.theresalou (Instagram, neuer Tab).
2. **Given** ein Kontaktlink, **When** er angeklickt wird, **Then** öffnet sich das Mailprogramm, die Telefon-App bzw. Instagram.

---

### User Story 5 – Navigation und Footer (Priority: P1)

Die Besucherin bewegt sich auf jedem Gerät sicher durch die Seite.

**Why this priority**: Ohne funktionierende Navigation sind alle anderen Stories nicht erreichbar.

**Independent Test**: Auf Handy und Desktop jede Seite über Menü und Footer erreichen.

**Acceptance Scenarios**:

1. **Given** das Handy, **When** das Burger-Menü geöffnet wird, **Then** erscheint ein bildschirmfüllendes Menü mit Home, Work, About, Contact mittig; das Menü schließt per X und führt zurück zur vorherigen Seite.
2. **Given** den Desktop (ab ca. 900 px), **When** eine Seite geladen ist, **Then** steht die Navigation (Work, About, Contact) sichtbar in der Kopfzeile, ohne Burger.
3. **Given** „Work" im Menü, **When** gewählt, **Then** springt die Seite zum Projektraster der Startseite.
4. **Given** jede Seite, **When** nach unten gescrollt wird, **Then** zeigt der Footer: Newsletter (außer auf About), Spalten Navigation, Contact (E-Mail, Atelierhaus, Bundesplatz 17, 10715 Berlin), Follow (Instagram, LinkedIn, Pinterest), Legal (Imprint, Privacy, Cookie settings), den Stempel sowie „© 2026 Theresa Lou · Photography & Art Direction · Berlin".
5. **Given** die Startseite, **When** der Footer ins Bild kommt, **Then** blenden die festen Texte unten links/rechts aus.

---

### User Story 6 – Rechtliches (Priority: P1)

Als Betreiberin muss Theresa Impressum und Datenschutzerklärung bereitstellen.

**Why this priority**: Rechtliche Pflicht in Deutschland vor dem Livegang.

**Independent Test**: Imprint und Privacy über den Footer öffnen.

**Acceptance Scenarios**:

1. **Given** den Footer, **When** „Imprint" oder „Privacy" gewählt wird, **Then** öffnet sich eine eigene Seite mit dem jeweiligen Text im Stil der Website.

---

### User Story 7 – Neues Projekt hinzufügen (Pflege) (Priority: P2)

Dennis (später Theresa) fügt ein neues Projekt hinzu.

**Why this priority**: Die Seite muss mit neuen Arbeiten wachsen, ohne Entwickler-Know-how.

**Independent Test**: Nach einer kurzen Anleitung ein Testprojekt anlegen und auf der Startseite sehen.

**Acceptance Scenarios**:

1. **Given** die Anleitung im Repo, **When** Dennis eine bestehende Projektseite kopiert, Texte und Bilder tauscht und einen Eintrag im Raster der Startseite ergänzt, **Then** erscheint das Projekt nach dem Veröffentlichen online.
2. **Given** neue Originalbilder, **When** sie nach der Anleitung vorbereitet werden, **Then** sind sie web-optimiert (Größe, Format) abgelegt.

---

### User Story 8 – Reichweite messen mit Einwilligung (Priority: P2)

Theresa möchte sehen, wie Besucher die Seite nutzen (Google Analytics) und Werbung auf Instagram/Facebook auswerten (Meta Pixel), rechtskonform.

**Why this priority**: Wichtig für Marketing, aber die Seite funktioniert auch ohne.

**Independent Test**: Seite erstmals öffnen, Banner prüfen; ablehnen → keine Anfragen an Google/Meta; zustimmen → Seitenaufruf erscheint in GA4 und Meta Events Manager.

**Acceptance Scenarios**:

1. **Given** ein erster Besuch, **When** eine Seite lädt, **Then** erscheint ein schlichter Banner im Seiten-Design mit „Accept" und „Decline" gleichwertig nebeneinander und Link zur Datenschutzerklärung; vor einer Wahl werden weder Google Analytics noch Meta Pixel geladen.
2. **Given** „Decline", **When** weitere Seiten besucht werden, **Then** erscheint kein Banner mehr und es werden keine Tracking-Daten gesendet.
3. **Given** „Accept", **When** Seiten besucht werden, **Then** werden Seitenaufrufe an GA4 und Meta Pixel gesendet.
4. **Given** der Footer-Link „Cookie settings", **When** er gewählt wird, **Then** erscheint der Banner erneut und die Wahl lässt sich ändern.

---

### Edge Cases

- Projekt mit nur einem Bild: kein Zähler, keine Pfeile, Klick führt zur Projektseite.
- Sehr schmale Bildschirme (unter 360 px): die E-Mail unten rechts auf dem Titelbild entfällt.
- Nutzer mit „Bewegung reduzieren": keine Animationen.
- JavaScript deaktiviert: alle Seiten, Bilder und Links bleiben erreichbar (Blättern im Raster per Wischen/Scrollen).
- Langsame Verbindung: Titelbild zuerst, weitere Bilder erst beim Scrollen laden.
- Lange Projektnamen im Raster werden mit „…" gekürzt.
- Projekte ohne eigene Story-Seite (siehe Annahmen).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Die Website MUSS die Seiten Start (Work), About, Contact, je eine Seite pro Projekt sowie Imprint und Privacy umfassen, jede mit eigener Adresse.
- **FR-002**: Gestaltung MUSS Entwurf v4 folgen: Schrift Manrope, Versalien mit leichter Sperrung für Navigation/Überschriften, Hintergrund #F4F1EC (Contact: Weiß), Logo als Bild, Stempel-Grafik.
- **FR-003**: Die Kopfzeile MUSS fest oben stehen, auf dem Titelbild hell und sonst schwarz dargestellt werden. Layout-Variante „4 Ecken" aus Entwurf v4: Logo links, Navigation (Work, About, Contact) bzw. Burger rechts; das Logo steht nicht mittig (Entscheidung 2026-12-21).
- **FR-004**: Hintergrundfarbe der Seite MUSS „Rosa" #F4F1EC sein (Contact: Weiß); die Variante Creme entfällt (Entscheidung 2026-12-21).
- **FR-005**: Die Startseite MUSS ein formatfüllendes Titelbild (eigene Bildvariante für Handy und Desktop) und das Projektraster wie in User Story 1 zeigen.
- **FR-006**: Mehrbild-Projekte im Raster MÜSSEN durchblätterbar sein (Wischen, Pfeile, Zähler, Abschluss „View story →").
- **FR-007**: Videos im Raster MÜSSEN stumm, automatisch und in Schleife laufen.
- **FR-008**: Projektseiten MÜSSEN auf dem Handy vertikal und auf dem Desktop als horizontale Strecke (Mausrad, Pfeiltasten, Fortschrittslinie) funktionieren, mit Credits, „← Work" und „Next story →".
- **FR-009**: Die About-Seite MUSS die Inhalte aus User Story 3 enthalten.
- **FR-010**: Die Kontaktseite MUSS die Inhalte aus User Story 4 enthalten.
- **FR-011**: Auf dem Handy MUSS ein Vollbild-Menü, auf dem Desktop eine sichtbare Navigation vorhanden sein.
- **FR-012**: Der Footer MUSS auf allen Seiten erscheinen (Inhalte siehe User Story 5).
- **FR-013**: Der Newsletter-Block (Text „Occasional notes on new work, projects and exhibitions.", E-Mail-Feld, runder „Sign up"-Button) MUSS angezeigt werden. Die Anmeldung MUSS im MVP echt über Brevo laufen, mit Double-Opt-in und Hinweis auf die Datenschutzerklärung; Erfolg und Fehler werden im Block angezeigt (Entscheidung 2026-12-21). Es dürfen keine geheimen Zugangsdaten (API-Keys) in die öffentliche Seite gelangen.
- **FR-014**: Alle Bilder MÜSSEN Alt-Texte haben (aus Entwurf v4 übernehmen) und web-optimiert sein; Bilder außerhalb des sichtbaren Bereichs laden verzögert.
- **FR-015**: Alle Bedienelemente MÜSSEN per Tastatur erreichbar sein; Links zu externen Diensten öffnen in neuem Tab.
- **FR-016**: Das Entwurfs-Umschaltmenü aus v4 DARF NICHT in die Live-Seite übernommen werden.
- **FR-017**: Die Seite MUSS Titel und Beschreibung für Suchmaschinen und Link-Vorschauen haben (Basis: „Theresa Lou – Photographer and Art Director based in Berlin. Fashion, beauty, editorial and portrait.").
- **FR-019**: Google Analytics 4 und Meta Pixel MÜSSEN eingebunden sein und DÜRFEN erst nach Einwilligung laden; die Wahl wird gespeichert, ist über „Cookie settings" im Footer änderbar, und die Datenschutzerklärung nennt beide Dienste.
- **FR-018**: Es MUSS eine kurze Anleitung „Neues Projekt hinzufügen" im Repo geben.

### Key Entities

- **Projekt**: Name, Kategorie (Beauty, Fashion, Portrait, Campaign, Video), Credits, Bilder/Video in Reihenfolge mit Alt-Texten, Position im Raster. MVP-Projekte laut Entwurf: Dior Beauty, Amber Hours, Gingham Tide, Blue Hour, Motion, L:A Bruket, Silver Lining, Slow Mornings, Pinstripe, Still Water, Shoreline, Leather & Light.
- **Seite**: Start, About, Contact, Imprint, Privacy, Projektseiten.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Jede Seite ist auf Handy und Desktop in höchstens zwei Klicks von jeder anderen Seite erreichbar.
- **SC-002**: Die Startseite zeigt das Titelbild auf einer normalen Mobilverbindung in unter 2,5 Sekunden.
- **SC-003**: Ein neues Projekt lässt sich mit der Anleitung in unter 30 Minuten hinzufügen, ohne Programmierkenntnisse über HTML-Grundlagen hinaus.
- **SC-004**: Theresa bestätigt, dass die Live-Seite Entwurf v4 entspricht.
- **SC-005**: Eine automatische Barrierefreiheitsprüfung (z. B. Lighthouse) ergibt mindestens 90 Punkte für Accessibility.

## Assumptions

- Seitensprache ist Englisch wie im Entwurf; Alt-Texte bleiben vorerst auf Deutsch wie im Entwurf.
- Nur Dior Beauty hat im Entwurf eine ausgearbeitete Projektseite. Für das MVP bekommen alle anderen Projekte eine Projektseite nach derselben Vorlage, mit den vorhandenen Bildern und Platzhalter-Credits, bis Theresa Credits liefert.
- Telefonnummer laut CI: +49 157 585 22 176. Logos, Emblem, Stempel und Sticker kommen aus der offiziellen CI (`assets/img/brand/`).
- Texte für Impressum und Datenschutz liefern Dennis/Theresa (oder ein Generator); die Seite stellt nur den Rahmen.
- Originalbilder in voller Auflösung liegen vor und werden für das Web verkleinert.
- Die Schrift Manrope wird selbst gehostet statt über Google Fonts geladen (Datenschutz, kein Drittanbieter laut Constitution).
- GA4-Mess-ID und Meta-Pixel-ID liefert Dennis; Meta-Pixel und GA4 werden ohne erweiterte Abgleiche (keine E-Mail-Übergabe) genutzt.
- Domain theresalou.com (abgeleitet aus der E-Mail-Adresse) wird bei INWX registriert und mit GitHub Pages verbunden; das ist nicht Teil dieser Spec.
