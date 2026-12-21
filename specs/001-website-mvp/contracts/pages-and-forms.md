# Contracts: Adressen und Formulare

## URLs
| Seite | Pfad |
|---|---|
| Start/Work | `/` (Raster: `/#work`) |
| About | `/about.html` |
| Contact | `/contact.html` |
| Imprint | `/imprint.html` |
| Privacy | `/privacy.html` |
| Projekt | `/projects/<slug>.html` |
| Nicht gefunden | `/404.html` (GitHub Pages automatisch) |

## Newsletter-Formular
- `method="post"`, `action` = Brevo-Formular-URL
- Feld `EMAIL` (type=email, required); Brevo-Pflichtfelder (z. B. `email_address_check` leer, `locale=en`) laut Brevo-Formular
- Erfolg: Brevo verschickt Double-Opt-in-Mail; Seite zeigt „Thank you! Please check your inbox to confirm."
- Fehler: „Something went wrong. Please try again."
