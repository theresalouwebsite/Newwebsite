# Research: Website-MVP

## 1. Seiten statt Radio-Buttons
- **Decision**: Der Entwurf simuliert Seiten mit versteckten Radio-Buttons. Live werden es echte HTML-Seiten mit normalen Links.
- **Rationale**: Eigene URLs (teilbar, Spec US2-4), Zurück-Taste, SEO, Barrierefreiheit, Prinzip II.
- **Alternatives**: Single-Page mit Hash-Routing – braucht JS, schlechter für SEO.

## 2. Kopfzeile hell/dunkel
- **Decision**: Startseite startet mit Klasse `onphoto` (weiß); `main.js` schaltet beim Scrollen über das Titelbild hinaus auf Schwarz (wie v4). Andere Seiten immer schwarz.
- **Alternatives**: Reines CSS (`mix-blend-mode`) – optisch nicht identisch mit v4.

## 3. Raster-Blättern und Projektstrecke
- **Decision**: CSS Scroll-Snap (funktioniert ohne JS per Wischen/Scrollen); JS ergänzt Pfeile, Zähler, „View story →"-Weiterleitung, Mausrad seitlich und Fortschrittslinie – Logik aus v4 übernommen und entschlackt.
- **Alternatives**: Slider-Bibliothek – verstößt gegen Prinzip I.

## 4. Mobiles Menü
- **Decision**: Lösung ohne Checkbox: Der Burger ist ein Link auf `#menu`, Overlay per `:target` – funktioniert ohne JS; JS schließt bei Bedarf und stellt den Scroll wieder her.
- **Alternatives**: Checkbox-Hack wie v4 – unklare Semantik für Screenreader.

## 5. Bilder
- **Decision**: Pro Bild zwei Größen: 1600 px (Desktop/Story) und 800 px (Raster/Handy), WebP Qualität ~80, per `srcset`/`sizes`. `width`/`height` setzen, `loading="lazy"` außer Titelbild (`fetchpriority="high"`). Vorbereitung offline mit kostenlosem Tool (Squoosh im Browser oder `sips`/`cwebp` am Mac), beschrieben im README.
- **Rationale**: Kein Build-Schritt im Repo nötig, Prinzip IV.
- **Hinweis**: Originalbilder liegen noch nicht im Repo/Projektordner; bis dahin werden die Bilder aus Entwurf v4 extrahiert (geringere Auflösung) und später ersetzt.

## 6. Schrift
- **Decision**: Manrope 400/500/600/700 als WOFF2 lokal (`@font-face`, `font-display: swap`).
- **Rationale**: Google-Fonts-Einbindung überträgt IP-Adressen an Google (DSGVO-Abmahnrisiko).

## 7. Newsletter (Brevo)
- **Decision**: Brevo-Anmeldeformular mit Double-Opt-in im Brevo-Konto anlegen. Auf der Seite ein normales HTML-Formular im v4-Design, das per POST an die öffentliche Formular-URL von Brevo (`https://…sibforms.com/serve/…`) sendet. `main.js` sendet per `fetch` und zeigt „Thank you!"/Fehler im Block; ohne JS normaler Formularversand. Kein Brevo-Skript, kein API-Key im Code.
- **Rationale**: Öffentliche Formular-URL ist kein Geheimnis; API-Keys wären auf einer statischen Seite öffentlich.
- **Alternatives**: Brevo-iframe/Embed-Skript – lädt Drittanbieter-Code und weicht vom Design ab.
- **Offen (kein Blocker)**: Formular-URL kommt von Dennis, sobald der Brevo-Zugang da ist. Fehlerfall prüfen, falls Brevo bei `fetch` CORS blockiert → dann Versand im versteckten iframe.

## 8. Hosting und Domain
- **Decision**: GitHub Pages aus Branch `main`, Ordner `/`. Datei `CNAME` mit `theresalou.com`; bei INWX A-Records auf GitHub-Pages-IPs und `www` als CNAME auf `theresalouwebsite.github.io`; „Enforce HTTPS" aktivieren.

## 9. Google Analytics 4 und Meta Pixel mit Einwilligung
- **Decision**: Eigener kleiner Cookie-Banner (`consent.js`, ca. 60 Zeilen) im Seiten-Design. Wahl in `localStorage` (`tl-consent`: `granted`/`denied`). Erst bei `granted` werden `gtag.js` (GA4, `anonymize`-Standard, Consent Mode v2 mit `ad_storage`/`analytics_storage` = granted) und `fbevents.js` (PageView) nachgeladen. Footer-Link „Cookie settings" öffnet den Banner erneut; bei Widerruf werden GA-/Meta-Cookies gelöscht.
- **Rationale**: Einwilligung vor dem Laden ist nach TDDDG §25/DSGVO Pflicht; eigener Banner ist kostenlos, ohne weiteren Drittanbieter und passt zu Prinzip I.
- **Alternatives**: Consent-Manager wie Cookiebot/Usercentrics – kostenpflichtig ab gewissem Umfang, zusätzlicher Drittanbieter, schwerer im Design anzupassen.
- **Hinweis**: Datenschutzerklärung muss GA4 und Meta (Datenübermittlung in die USA, EU-US Data Privacy Framework) nennen; Texte liefern Dennis/Theresa bzw. Generator.
