# Spec 006 – Coming-soon-Seite vor der Website

Status: In Arbeit · Auftrag Dennis, 25.12.2026

## Ziel
Bis zum Launch sehen Besucher statt der Website eine ansprechende Seite: Die Seite ist im Aufbau und kommt bald. Wer informiert werden möchte, meldet sich zum Newsletter an.

## Anforderungen
- **FR-001** Neue Seite `soon.html` im Stil der Website: Titelbild (Desktop schwimmendes Bild, mobil das mobile Titelbild) mit dunkler Abdunklung, weißes Logo, „Coming soon", kurzer Text, Newsletter-Formular (Brevo, Double-Opt-in, wie im Footer), E-Mail-Adresse, Instagram, Impressum und Datenschutz.
- **FR-002** Vorschaltung: `assets/js/gate.js` wird als erstes Skript in alle Seiten eingebunden und leitet auf `soon.html` um, solange `ON = true` ist.
- **FR-003** Ausgenommen sind `soon.html`, `imprint.html`, `privacy.html` und die drei `newsletter-*.html`-Seiten (rechtlich nötig bzw. Teil des Anmeldeablaufs).
- **FR-004** Zugang für Dennis und Theresa: Ein Aufruf mit `?preview` merkt sich den Zugang im Browser (localStorage) und zeigt die volle Seite; `?preview=off` hebt ihn auf.
- **FR-005** Abschalten zum Launch: in `gate.js` `ON = false` setzen (eine Zeile).
- **FR-006** Die Coming-soon-Seite ist indexierbar; die übrigen Seiten bleiben unverändert.

## Grenzen
Ein Weiterleitungs-Skript ist kein Schutz: Wer JavaScript abschaltet oder den Quelltext liest, sieht die Seiten. GitHub Pages bietet keine serverseitige Sperre.

## Aufgaben
- [x] T001 Spec
- [x] T002 `soon.html` mit eigenem Stil
- [x] T003 `gate.js` und Einbindung in alle Seiten außer FR-003
- [x] T004 html-validate, Screenshots Desktop/Mobil, Umleitung und `?preview` testen
- [x] T006 Button auf der Coming-soon-Seite beige statt pink (Theresa, 26.12.)
- [ ] T005 Beim Launch `ON = false`
