# Data Model: Website-MVP

Keine Datenbank. „Daten" sind HTML-Dateien und Bildordner.

## Projekt
| Feld | Wo | Regel |
|---|---|---|
| slug | Dateiname `projects/<slug>.html`, Bildordner `assets/img/projects/<slug>/` | klein, Bindestriche |
| Name | `<h1>`, `<title>`, Rasterfeld | Pflicht |
| Kategorie | Rasterfeld (aria-label), About „Latest projects" | Beauty, Fashion, Portrait, Campaign, Video |
| Credits | Block auf Projektseite | Zeilen, frei; Platzhalter erlaubt |
| Medien | `01.webp`, `02.webp` … in Reihenfolge | Alt-Text Pflicht |
| Reihenfolge | Position im Raster auf `index.html` | bestimmt auch „Next story →" |

**Next story**: Jede Projektseite verlinkt fest auf das nächste Projekt im Raster; das letzte auf das erste.

## Seite
Start, About, Contact, Imprint, Privacy, 404, Projektseiten – je eigene Datei mit gleicher Kopfzeile und Footer.
