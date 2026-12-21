# Feature Specification: Newsletter-Kommunikation (Double-Opt-in)

**Feature Branch**: `002-newsletter-mails`

**Created**: 2026-12-21

**Status**: Approved (Dennis, 2026-12-21)

**Input**: Dennis: „Wir brauchen noch sämtliche Double-Opt-in-Seiten" und „diese Seite muss besser werden" (Screenshot der Standard-Bestätigungsmail von Brevo: grauer Brevo-Look, Button „JA, MELDEN SIE MICH ZU DIESER LISTE AN", Mischung aus Du und Sie).

## User Scenarios & Testing *(mandatory)*

### User Story 1 – Anmeldung bestätigen (Priority: P1)

Eine Besucherin trägt ihre E-Mail ins Newsletter-Feld ein und erhält eine Bestätigungsmail, die wie die Website aussieht und eindeutig sagt, was zu tun ist.

**Why this priority**: Ohne Bestätigung keine Anmeldung (Double-Opt-in, DSGVO); die Standard-Mail von Brevo wirkt fremd und uneinheitlich.

**Independent Test**: Testadresse anmelden, Mail in Apple Mail, Gmail und Outlook (hell und dunkel) prüfen, Button klicken.

**Acceptance Scenarios**:

1. **Given** eine Anmeldung, **When** die Mail ankommt, **Then** kommt sie von „Theresa Lou <studio@theresalou.com>", Betreff „Please confirm your subscription", mit Logo, rosa Hintergrund (#F4F1EC), kurzem Text und schwarzem Button „Confirm subscription".
2. **Given** externe Bilder sind blockiert, **When** die Mail geöffnet wird, **Then** bleibt sie lesbar (Logo-Alt-Text „THERESA · LOU", Button als Text).
3. **Given** der Button, **When** er geklickt wird, **Then** öffnet sich `newsletter-confirmed.html` auf der Website.
4. **Given** ein Dark-Mode-Mailprogramm, **When** die Mail angezeigt wird, **Then** bleiben Text und Button lesbar.
5. Die Mail enthält keinen Brevo-Werbehinweis, soweit der Brevo-Tarif das erlaubt.

### User Story 2 – Bestätigungsseiten (Priority: P1)

Nach dem Absenden und nach dem Klick auf den Link landet die Besucherin auf Seiten im Website-Design.

**Acceptance Scenarios**:

1. Nach Absenden (ohne JavaScript): `newsletter-check-inbox.html`; mit JavaScript: Meldung direkt im Newsletter-Block.
2. Nach Klick in der Mail: `newsletter-confirmed.html`.
3. Nach Abmeldung: `newsletter-unsubscribed.html`.

*(Seiten sind bereits gebaut, PR 3.)*

### User Story 3 – Finale Willkommensmail (Priority: P3)

Nach der Bestätigung erhält die Besucherin eine kurze Willkommensmail im gleichen Design.

**Acceptance Scenarios**:

1. **Given** eine bestätigte Anmeldung, **When** Brevo die finale Mail sendet, **Then** kommt sie mit Betreff „Welcome to the newsletter", gleichem Design, kurzem Dank, Link zur Website und Abmeldelink.

### Edge Cases

- Mehrfachanmeldung derselben Adresse: Brevo verschickt erneut die Bestätigung; keine Fehlermeldung auf der Seite.
- Link älter als Brevos Gültigkeit: Brevo-Fehlerseite (nicht gestaltbar) – akzeptiert.
- Domain noch nicht live: Testphase läuft über die Vorschau `https://theresalouwebsite.github.io/Newwebsite/` (siehe FR-007).

## Requirements *(mandatory)*

- **FR-001**: Die Bestätigungsmail MUSS als eigenes HTML-Template in Brevo hinterlegt sein (Vorlage im Repo unter `brevo/`), mit Brevos Bestätigungslink-Platzhalter.
- **FR-002**: Design MUSS der Website folgen (Farben, Logo, Typografie mit Mail-sicheren Ersatzschriften, schwarzer Button).
- **FR-003**: Sprache der Mails: Englisch wie die Website (entschieden 2026-12-21). Das Brevo-Formular wird in Brevo ebenfalls auf Englisch gestellt.
- **FR-004**: Footer der Mail MUSS Absender, Kontakt, Impressum und Datenschutz verlinken.
- **FR-005**: Brevo-Einstellungen MÜSSEN auf die drei Seiten aus User Story 2 zeigen.
- **FR-006**: Nach der Bestätigung MUSS eine Willkommensmail (finale Bestätigungsmail in Brevo) verschickt werden, Vorlage `brevo/welcome.html`, mit Abmeldelink `{{ unsubscribe }}`.
- **FR-007**: Testphase: Alle Links und Bilder der Mails und alle Brevo-Weiterleitungen zeigen auf die Vorschau `https://theresalouwebsite.github.io/Newwebsite/`, damit der ganze Ablauf über die Kontaktseite getestet werden kann. Mit Livegang der Domain werden sie per Suchen & Ersetzen auf `https://theresalou.com/` umgestellt.

## Success Criteria *(mandatory)*

- **SC-001**: Testanmeldung durchläuft Formular → Mail → Bestätigung → Seite ohne Brevo-Standardoptik.
- **SC-002**: Mail in Apple Mail, Gmail (Web), Outlook (Mac) in hell und dunkel lesbar.

## Assumptions

- Absenderadresse studio@theresalou.com ist in Brevo verifiziert (laut Screenshot bereits so).
- Das Einfügen des Templates und die Einstellungen in Brevo macht Dennis; Claude liefert Code und Anleitung.
