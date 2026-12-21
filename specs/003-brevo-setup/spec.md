# Feature Specification: Eigene Newsletter-Mails in Brevo aktivieren

**Feature Branch**: `003-brevo-setup`

**Created**: 2026-12-21

**Status**: Done (Test 2026-12-21, 20:09: Bestätigungs- und Willkommensmail kommen im eigenen Design an; Dark-Mode-Umfärbung durch Outlook wird akzeptiert)

**Input**: Dennis, Testanmeldung über die Vorschau (2026-12-21, 19:59): Die Bestätigungsmail kommt noch im Brevo-Standard. Betreff „Bestätige deine Anmeldung", blauer Button „JA, MELDEN SIE MICH ZU DIESER LISTE AN", deutscher Text mit Du und Sie gemischt.

## Befund

- Die Vorlagen aus Spec 002 (`brevo/double-opt-in.html`, `brevo/welcome.html`) liegen nur im Repo. In Brevo sind sie noch nicht hinterlegt und dem Formular nicht zugewiesen.
- Das Brevo-Formular steht noch auf Deutsch. Daher kommen Betreff und Standardtext auf Deutsch.
- Absender „Theresa Lou <studio@theresalou.com>" funktioniert schon.
- Das Logo wird im Mailprogramm erst nach „Externe Bilder herunterladen" angezeigt. Das ist normal; der Alt-Text „THERESA · LOU" deckt den Fall ab.

## User Scenarios & Testing *(mandatory)*

### User Story 1 – Eigene Bestätigungsmail kommt an (Priority: P1)

Wer sich über die Website anmeldet, bekommt die Mail im Design der Website statt der Brevo-Standardmail.

**Independent Test**: Neue Testadresse über `https://theresalouwebsite.github.io/Newwebsite/contact.html` anmelden.

**Acceptance Scenarios**:

1. **Given** eine neue Anmeldung, **When** die Mail ankommt, **Then** lautet der Betreff „Please confirm your subscription", der Text ist Englisch, der Button ist schwarz mit „Confirm subscription".
2. **Given** der Button, **When** er geklickt wird, **Then** öffnet sich `newsletter-confirmed.html` der Vorschau.
3. **Given** Outlook (Mac, dunkel), **When** die Mail angezeigt wird, **Then** sind Text und Button lesbar.

### User Story 2 – Willkommensmail kommt an (Priority: P2)

Nach der Bestätigung kommt die Willkommensmail aus `brevo/welcome.html`, Betreff „Welcome to the newsletter".

### User Story 3 – Weiterleitungen (Priority: P2)

Nach Absenden ohne JavaScript erscheint `newsletter-check-inbox.html`, nach Abmeldung `newsletter-unsubscribed.html`, jeweils auf der Vorschau.

### Edge Cases

- Gleiche Adresse erneut angemeldet: Brevo schickt evtl. keine neue Mail, wenn der Kontakt schon existiert. Für Tests neue Adresse nutzen (z. B. `name+test1@…`) oder den Kontakt in Brevo vorher löschen.
- Eigene Vorlage erscheint nicht in der Auswahl im Formular: Vorlage braucht den Bestätigungslink `{{ doubleoptin }}` und ist laut Brevo-Hilfe als Double-Opt-in-Vorlage zu kennzeichnen (Tag `optin`).

## Requirements *(mandatory)*

- **FR-001**: In Brevo MUSS eine Vorlage „TL – Double Opt-in" mit dem Code aus `brevo/double-opt-in.html` angelegt sein (Vorlagen → Neue Vorlage → Eigenen Code einfügen), Betreff „Please confirm your subscription", Absender „Theresa Lou <studio@theresalou.com>".
- **FR-002**: Das Formular MUSS in Schritt „Bestätigung" (Double-Opt-in) diese Vorlage statt der Standardvorlage verwenden.
- **FR-003**: Die Formularsprache MUSS auf Englisch stehen.
- **FR-004**: Die finale Bestätigungsmail MUSS aktiv sein, mit Vorlage „TL – Welcome" aus `brevo/welcome.html`, Betreff „Welcome to the newsletter".
- **FR-005**: Die Weiterleitungen MÜSSEN auf die drei Vorschau-Seiten zeigen (siehe Spec 002, plan.md).
- **FR-006**: Das Repo ändert sich nur, falls der Test einen Fehler in den Vorlagen zeigt. Dann wird die Vorlage im Repo korrigiert und neu in Brevo eingefügt.

## Success Criteria *(mandatory)*

- **SC-001**: Testanmeldung zeigt Bestätigungsmail und Willkommensmail im Website-Design, ohne Brevo-Standardoptik.
- **SC-002**: Screenshot beider Mails aus Outlook liegt Dennis vor und ist freigegeben.

## Assumptions

- Die Einrichtung in Brevo macht Dennis (Zugang liegt bei ihm). Claude liefert Schritte und prüft Screenshots.
- Kein Brevo-API-Schlüssel im Repo oder im Chat.
- Quelle für die Brevo-Schritte: Brevo-Hilfe „Create a custom double opt-in (DOI) email template for a sign-up form created in Brevo".
