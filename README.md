# theresalou.com

Portfolio-Website von Theresa Lou, Photographer & Art Director, Berlin.
Reines HTML und CSS mit etwas JavaScript – kein Framework, kein Build-Schritt.
Regeln: [.specify/memory/constitution.md](.specify/memory/constitution.md) · Spezifikation: [specs/001-website-mvp/](specs/001-website-mvp/)

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite: Titelbild + Projektraster (`#work`) |
| `projects/<name>.html` | eine Seite pro Projekt |
| `about.html`, `contact.html`, `imprint.html`, `privacy.html`, `404.html` | weitere Seiten |
| `assets/css/style.css` | alle Styles |
| `assets/js/main.js` | Komfortfunktionen (Raster-Blättern, Strecke, Newsletter) |
| `assets/js/consent.js` | Cookie-Banner, Google Analytics 4 + Meta Pixel (IDs oben eintragen) |
| `assets/img/projects/<name>/` | Projektbilder `01.webp` (1600 px) + `01-small.webp` (800 px) |
| `assets/img/projects/PROJECTS.md` | Reihenfolge, Credits, Original-Dateinamen |

Kopfzeile, Menü und Footer stehen bewusst in jeder Datei. Änderungen daran mit „Suchen & Ersetzen in allen Dateien" (z. B. in VS Code) machen.

## Seite lokal ansehen

```bash
python3 -m http.server 8000
```
Dann http://localhost:8000 öffnen.

## Neues Projekt hinzufügen

1. **Bilder vorbereiten**: Web-Versionen (LO-RES_WEB) nehmen und je Bild zwei WebP-Dateien erzeugen:
   lange Kante 1600 px → `01.webp`, lange Kante 800 px → `01-small.webp`, Qualität ca. 80.
   Einfach im Browser mit [Squoosh](https://squoosh.app), oder am Mac im Terminal:
   ```bash
   brew install webp   # einmalig
   cwebp -q 80 -resize 1600 0 bild.jpg -o 01.webp       # Hochformat: -resize 0 1600
   cwebp -q 80 -resize 800 0 bild.jpg -o 01-small.webp
   ```
   Ordner `assets/img/projects/<name>/` anlegen (klein, Bindestriche, z. B. `new-project`).
2. **Projektseite**: eine bestehende Seite in `projects/` kopieren, z. B. `dior-beauty.html` → `new-project.html`.
   Darin ändern: `<title>`, `<meta name="description">`, `<h1>`, die Credits (zweimal: `mob cred` und `cp`),
   die `<img>`-Zeilen (Pfade, `width`/`height` der großen Datei, `alt`-Text) und den „Next story →"-Link (zweimal + einmal in der Strecke).
3. **Startseite**: in `index.html` ein `<div class="st">…</div>`-Block kopieren und an der gewünschten Stelle einfügen;
   Pfade, Name und Zähler (`1 / n`) anpassen. Bei nur einem Bild die Pfeile, den Zähler und „View story →" weglassen.
4. **Reihenfolge**: das Projekt davor muss mit „Next story →" auf das neue zeigen, das neue auf das nächste.
5. In `assets/img/projects/PROJECTS.md` eintragen.
6. Lokal ansehen, dann per Pull Request veröffentlichen (siehe unten).

## Einstellungen

- **Google Analytics / Meta Pixel**: IDs oben in `assets/js/consent.js` eintragen. Ohne IDs erscheint kein Banner.
- **Newsletter (Brevo)**: Das eigene Formular sendet an die Brevo-Formular-URL (`action="https://04b40d29.sibforms.com/serve/…"` in jeder Seite). Das Brevo-Skript und die Brevo-Styles werden bewusst nicht eingebunden. Bei einem neuen Brevo-Formular die URL in allen Seiten per Suchen & Ersetzen tauschen.
  Mail-Vorlagen: `brevo/double-opt-in.html` (Bestätigungsmail) und `brevo/welcome.html` (Willkommensmail). Schritte in Brevo: [specs/002-newsletter-mails/plan.md](specs/002-newsletter-mails/plan.md).
  Testphase: Vorlagen und Brevo-Weiterleitungen zeigen auf `https://theresalouwebsite.github.io/Newwebsite/`:
  - nach Absenden: `https://theresalouwebsite.github.io/Newwebsite/newsletter-check-inbox.html`
  - nach Klick auf den Bestätigungslink: `https://theresalouwebsite.github.io/Newwebsite/newsletter-confirmed.html`
  - Abmeldeseite: `https://theresalouwebsite.github.io/Newwebsite/newsletter-unsubscribed.html`
  Bei Livegang der Domain überall `https://theresalouwebsite.github.io/Newwebsite/` durch `https://theresalou.com/` ersetzen (Vorlagen und Brevo).
- **Domain**: Datei `CNAME` mit `theresalou.com` anlegen und DNS bei INWX setzen (A-Records auf GitHub Pages, `www` als CNAME auf `theresalouwebsite.github.io`).

## Veröffentlichen

Änderungen auf einem Branch machen und als Pull Request öffnen. Die Prüfung (HTML-Validierung, Linkcheck) läuft automatisch.
Wenn sie grün ist und die Seite lokal geprüft wurde ([Checkliste](specs/001-website-mvp/quickstart.md)), mergen – GitHub Pages veröffentlicht `main` automatisch.

## Lizenzen

Schrift Manrope: SIL Open Font License 1.1 (`assets/fonts/OFL.txt`). Alle Fotos © Theresa Lou, Portrait auf der About-Seite © Victoria Kaempfe.
