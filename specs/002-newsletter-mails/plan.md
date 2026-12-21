# Implementation Plan: Newsletter-Kommunikation (Double-Opt-in)

**Branch**: `brevo-doi-mail` | **Spec**: [spec.md](spec.md)

## Summary

Zwei eigene Mail-Vorlagen (Bestätigung, Willkommen) als HTML im Repo unter `brevo/`, die Dennis in Brevo einfügt. Für den Test zeigen alle Links und Bilder auf die GitHub-Pages-Vorschau. Die Website-Seiten aus PR 3 bleiben unverändert.

## Technical Context

- Mail-HTML: Tabellenlayout, nur Inline-Styles, max. 520 px, keine Webfonts (Manrope mit Fallback Helvetica/Arial), `color-scheme: light only`.
- Brevo-Platzhalter: `{{ doubleoptin }}` (Bestätigungslink), `{{ unsubscribe }}` (Abmeldung).
- Basis-URL Testphase: `https://theresalouwebsite.github.io/Newwebsite/`; Live: `https://theresalou.com/`.
- Keine Änderung an Website-Code, kein neues Werkzeug.

## Constitution Check

Einfachheit (reines HTML, kein Build) ✓ · Vorlage v4/CI-Farben ✓ · Datenschutz (Double-Opt-in, Abmeldelink) ✓ · Arbeit über PR ✓

## Brevo-Einstellungen (Dennis)

1. Formular → Sprache Englisch.
2. Double-Opt-in-Vorlage: Inhalt von `brevo/double-opt-in.html`, Betreff „Please confirm your subscription", Absender „Theresa Lou <studio@theresalou.com>".
3. Weiterleitung nach Absenden: `…/Newwebsite/newsletter-check-inbox.html`; nach Bestätigung: `…/Newwebsite/newsletter-confirmed.html`.
4. Finale Bestätigungsmail aktivieren: Inhalt von `brevo/welcome.html`, Betreff „Welcome to the newsletter".
5. Abmeldeseite: `…/Newwebsite/newsletter-unsubscribed.html`.

## Test

Über `https://theresalouwebsite.github.io/Newwebsite/contact.html` anmelden → Seite/Meldung → Mail → Button → `newsletter-confirmed.html` → Willkommensmail → Abmeldelink → `newsletter-unsubscribed.html`.
