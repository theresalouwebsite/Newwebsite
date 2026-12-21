# Tasks: Newsletter-Kommunikation (Double-Opt-in)

**Input**: [spec.md](spec.md), [plan.md](plan.md)

## Phase 1: Bestätigungsmail (US1, P1)

- [x] T001 [US1] Vorlage `brevo/double-opt-in.html` (Design, Button `{{ doubleoptin }}`, Footer)
- [x] T002 [US1] Sprache Englisch festschreiben (FR-003)
- [x] T003 [US1] Links und Logo auf Vorschau-Basis-URL umstellen (FR-007)

## Phase 2: Bestätigungsseiten (US2, P1)

- [x] T004 [US2] Seiten `newsletter-check-inbox/confirmed/unsubscribed.html` (bereits PR 3)

## Phase 3: Willkommensmail (US3)

- [x] T005 [US3] Vorlage `brevo/welcome.html` im gleichen Design, mit Website-Link und `{{ unsubscribe }}`

## Phase 4: Doku und Prüfung

- [x] T006 README: Brevo-Schritte mit Vorschau-URLs und Hinweis auf Umstellung bei Livegang
- [x] T007 Vorschau beider Mails rendern und prüfen, CI grün
- [ ] T008 Dennis: Einstellungen in Brevo laut plan.md setzen
- [ ] T009 Dennis: Testdurchlauf über contact.html (SC-001, SC-002)
- [ ] T010 Bei Livegang der Domain: Basis-URL in `brevo/*.html` und Brevo auf `https://theresalou.com/` umstellen
