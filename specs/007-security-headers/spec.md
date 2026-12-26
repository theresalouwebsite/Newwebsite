# Spec 007 – Sicherheitsregeln im Browser

Status: Umgesetzt · Auftrag Dennis, 26.12.2026

## Ziel
Die Website legt fest, was der Browser laden darf, und gibt beim Klick auf fremde Links keine vollständigen Adressen weiter. GitHub Pages erlaubt keine eigenen HTTP-Header, deshalb geschieht das per `<meta>`-Tag.

## Anforderungen
- **FR-001** Jede Seite hat direkt nach `<meta charset>` eine Content-Security-Policy: Skripte, Styles, Bilder und Schriften nur von der eigenen Domain; Formular und Anmeldung nur an die eigene Seite und an Brevo (`04b40d29.sibforms.com`); kein `<object>`, `<base>` nur auf die eigene Domain, HTTP wird auf HTTPS gehoben.
- **FR-002** Keine Inline-Skripte und -Styles. Der `<style>`-Block aus `soon.html` wandert in `assets/css/style.css`. Ausnahme: das kurze `<base>`-Skript in `404.html`, per SHA-256-Hash erlaubt.
- **FR-003** Jede Seite setzt `<meta name="referrer" content="strict-origin-when-cross-origin">`: fremde Seiten sehen nur `https://theresalou.com`, nicht die Unterseite.
- **FR-004** Externe Links mit `target="_blank"` haben `rel="noopener noreferrer"` (war schon überall so, geprüft).
- **FR-005** Spam-Schutz im Newsletter-Formular: Brevo-Honeypot-Feld `email_address_check` (war schon vorhanden, geprüft).

## Grenzen
- `frame-ancestors` (Schutz gegen Einbetten in fremde Seiten) wirkt nur als HTTP-Header, nicht per `<meta>`; bei GitHub Pages nicht möglich.
- Wer das `<base>`-Skript in `404.html` ändert, muss den Hash in der CSP neu berechnen.
- Vor dem Einschalten von GA4 oder Meta Pixel (`consent.js`) die CSP in allen Seiten um deren Adressen erweitern.

## Aufgaben
- [x] T001 Spec
- [x] T002 CSP und Referrer-Policy in alle 28 Seiten
- [x] T003 Inline-Style aus `soon.html` in `style.css`
- [x] T004 Links und Honeypot prüfen
- [x] T005 html-validate, Browsertest ohne CSP-Verstöße (Seiten, Formular, 404), Screenshot `soon.html`
