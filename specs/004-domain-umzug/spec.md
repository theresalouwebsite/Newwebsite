# Feature Specification: Umzug von theresalou.com auf die neue Website

**Feature Branch**: `004-domain-umzug`

**Created**: 2026-12-21

**Status**: Draft (Entscheidungen Dennis 2026-12-21: Transfer zu INWX, Mail zu iCloud+)

**Input**: Dennis: „nun müssen wir den Umzug vorbereiten". Die neue Website läuft als Vorschau unter `https://theresalouwebsite.github.io/Newwebsite/`, die alte Seite noch unter theresalou.com. Die Domain soll laut Projektentscheidung zu INWX, das Hosting ist GitHub Pages.

## User Scenarios & Testing *(mandatory)*

### User Story 1 – theresalou.com zeigt die neue Website (Priority: P1)

Wer `theresalou.com` oder `www.theresalou.com` aufruft, sieht die neue Website über HTTPS.

**Independent Test**: Beide Adressen im Browser und mit `dig` prüfen; Zertifikat gültig, `www` leitet auf die Hauptadresse.

**Acceptance Scenarios**:

1. **Given** DNS ist umgestellt, **When** `https://theresalou.com` aufgerufen wird, **Then** erscheint die neue Startseite mit gültigem Zertifikat.
2. **Given** `http://` oder `www.`, **When** aufgerufen, **Then** Weiterleitung auf `https://theresalou.com/`.
3. **Given** die Vorschau-Adresse `theresalouwebsite.github.io/Newwebsite/`, **When** aufgerufen, **Then** Weiterleitung auf `theresalou.com` (macht GitHub automatisch).

### User Story 2 – E-Mail läuft ohne Unterbrechung (Priority: P1)

`studio@theresalou.com` empfängt und sendet während und nach dem Umzug weiter. Brevo darf weiter als `studio@theresalou.com` senden.

**Acceptance Scenarios**:

1. **Given** der Umzug, **When** eine Mail an studio@theresalou.com geht, **Then** kommt sie an (MX unverändert).
2. **Given** der Umzug zu iCloud+, **When** Theresa in Apple Mail als studio@theresalou.com sendet, **Then** kommt die Mail an und besteht SPF/DKIM.
3. **Given** eine Brevo-Mail, **When** sie verschickt wird, **Then** besteht sie SPF/DKIM/DMARC (Brevo-Einträge übernommen).

### User Story 3 – Alte Links landen sinnvoll (Priority: P2)

Alte Adressen der bisherigen Seite (Google, Instagram-Bio, geteilte Links) führen auf die passende neue Seite statt ins Leere.

**Acceptance Scenarios**:

1. **Given** eine alte Projekt-URL, **When** aufgerufen, **Then** landet man auf der neuen Projektseite (oder Startseite).
2. **Given** eine unbekannte URL, **When** aufgerufen, **Then** erscheint die eigene 404-Seite.

### User Story 4 – Links und Einstellungen zeigen auf die Domain (Priority: P2)

Mail-Vorlagen, Brevo-Weiterleitungen und interne Verweise zeigen auf `https://theresalou.com/` (Task T010 aus Spec 002).

### Edge Cases

- DNS-Umstellung braucht bis zu 24–48 h; in dieser Zeit sehen manche noch die alte Seite. Umzug daher abends/wochenends, alte Seite erst nach 48 h kündigen.
- HTTPS-Zertifikat stellt GitHub erst nach erfolgreicher DNS-Prüfung aus (Minuten bis ~1 h); „Enforce HTTPS" erst danach aktivierbar.
- Domain-Transfer zu INWX: Auth-Code nötig, Domain darf nicht in den ersten 60 Tagen nach Registrierung/Transfer sein; während des Transfers DNS unverändert lassen.
- Wird beim Transfer der DNS-Dienst des alten Anbieters abgeschaltet, fallen Mail-Einträge weg → alle Einträge vorher bei INWX nachbauen.

## Requirements *(mandatory)*

- **FR-001**: Vor jeder Änderung MUSS eine vollständige Liste aller aktuellen DNS-Einträge (A, AAAA, CNAME, MX, TXT inkl. SPF/DKIM/DMARC/Brevo, SRV) gesichert sein.
- **FR-002**: Im Repo MUSS eine Datei `CNAME` mit `theresalou.com` liegen; in GitHub Pages MUSS die Custom Domain gesetzt und „Enforce HTTPS" aktiv sein.
- **FR-003**: DNS MUSS so gesetzt werden: `@` A → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `@` AAAA → 2606:50c0:8000::153 … 8003::153; `www` CNAME → `theresalouwebsite.github.io`. Mail-Einträge bleiben unverändert.
- **FR-004**: Die Domain SOLL in der GitHub-Organisation verifiziert werden (TXT-Eintrag `_github-pages-challenge-theresalouwebsite`), damit niemand sonst sie auf GitHub Pages nutzen kann.
- **FR-005**: Für die wichtigsten alten URLs MÜSSEN Weiterleitungsseiten angelegt werden (kleine HTML-Datei mit `meta refresh` und `rel=canonical`, da GitHub Pages keine Server-Weiterleitungen kann). Liste aus der Sitemap der alten Seite (25.12.): `/about-wva/` → about, `/say-hi/` → contact, `/imprint/` → imprint, `/slideshow/` → Start; `/stories/<alt>/` → passendes Projekt (dior-beauty, webelongtothesea → we-belong-to-the-sea, neubau-eyewear-m3m → neubau-solar-orange, la-bruket, venus-x-blonde-magazine → venus, mimi-for-mirrrs-management → mimi-arok, dania-macias, solopreneur, lotte, lydia-amasko). Alte Stories ohne neues Projekt (18 Stück) → Start #work. Umgesetzt als `<pfad>/index.html`.
- **FR-006**: Alle Vorschau-URLs (`theresalouwebsite.github.io/Newwebsite/`) in `brevo/*.html`, README und Brevo-Formular MÜSSEN auf `https://theresalou.com/` umgestellt werden.
- **FR-007**: Impressum und Datenschutz MÜSSEN vor dem Umzug echte Texte enthalten (keine gelben Platzhalter), da die Seite dann öffentlich unter der Domain läuft.
- **FR-008**: `noindex` darf nur auf Seiten bleiben, die nicht in Suchmaschinen sollen; eine `sitemap.xml` und `robots.txt` SOLLEN angelegt werden.
- **FR-009**: Die Domain liegt heute bei one.com und MUSS zu INWX transferiert werden (Auth-Code von one.com). DNS läuft danach über INWX-Nameserver; alle Einträge aus FR-012 MÜSSEN vor Abschluss des Transfers bei INWX angelegt sein.
- **FR-010**: Das Postfach studio@theresalou.com liegt heute bei one.com und MUSS zu iCloud+ (Eigene E-Mail-Domain, Theresas Apple-Account) umziehen. Vorher MÜSSEN alle vorhandenen Mails gesichert bzw. per Apple Mail von one.com nach iCloud kopiert werden.
- **FR-011**: Die alte Seite läuft im CMS Vsble (A-Record heute 77.83.141.231), Domain und Mail liegen bei one.com. Vsble und das one.com-Paket werden erst gekündigt, wenn Website, Mail und Brevo nach dem Umzug 48 h fehlerfrei laufen. Vorher Inhalte/Texte aus Vsble sichern, falls noch etwas gebraucht wird.
- **FR-012**: Ziel-DNS bei INWX:
  - GitHub Pages: siehe FR-003.
  - Brevo (aus one.com übernommen): CNAME `brevo1._domainkey` → `b1.theresalou-com.dkim.brevo.com`; CNAME `brevo2._domainkey` → `b2.theresalou-com.dkim.brevo.com`; TXT `@` → `brevo-code:fb37144ca4d26e59147752464e169266`; TXT `_dmarc` → `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com`.
  - iCloud+ (Werte aus Apples Einrichtung, 26.12.): MX `@` → `mx01.mail.icloud.com.` und `mx02.mail.icloud.com.` (Priorität 10); TXT `@` → `apple-domain=Xt0xb6ujvZWBoMzY`; TXT `@` → `"v=spf1 include:icloud.com ~all"`; CNAME `sig1._domainkey` → `sig1.dkim.theresalou.com.at.icloudmailadmin.com.`
  - one.com-Einträge (MX, ed1/ed2/rsa1/rsa2-DKIM, one.com-SPF) entfallen.

## Success Criteria *(mandatory)*

- **SC-001**: `https://theresalou.com` und `https://www.theresalou.com` zeigen die neue Seite mit gültigem Zertifikat.
- **SC-002**: Testmail an studio@theresalou.com kommt an; Brevo-Testanmeldung läuft komplett über theresalou.com.
- **SC-003**: Keine Ausfallzeit der Mail; Website-Ausfall höchstens während der DNS-Umstellung.
- **SC-004**: Linkcheck auf der Live-Domain ohne Fehler.

## Assumptions

- DNS-Änderungen und Domain-Transfer macht Dennis in den Anbieter-Oberflächen; Claude liefert exakte Einträge und prüft danach mit `dig`/Browser.
- GitHub Pages ist für `main` / root eingeschaltet (Vorschau funktioniert).
- Keine Zugangsdaten im Chat oder Repo.

## Ablauf (Stand 25.12.2026)

Die Website kann vor dem Mail-Umzug umziehen: Im one.com-DNS werden nur `@` A/AAAA und `www` geändert, MX und alle Mail-Einträge bleiben. Da die Coming-soon-Seite aktiv ist (Spec 006), zeigt theresalou.com danach diese statt der alten Vsble-Seite.

1. **Website** (Dennis): Domain in der GitHub-Organisation verifizieren (FR-004), PR „Umzug" mergen, in Settings → Pages Custom Domain `theresalou.com` eintragen, im one.com-DNS FR-003 setzen; nach Zertifikat „Enforce HTTPS".
2. **Brevo** (Dennis): Weiterleitungs-URLs im Formular auf theresalou.com umstellen, Vorlagen aus `brevo/*.html` neu einfügen.
3. **Mail** (Theresa, Dennis): Mails sichern, iCloud+ „Eigene E-Mail-Domain" einrichten, Apples Einträge im DNS setzen (ersetzen one.com-MX/SPF/DKIM), Test.
4. **Transfer** (Dennis): komplette Zone FR-012 bei INWX anlegen, dann Transfer mit Auth-Code von one.com.
5. **Kündigen** (Theresa): Vsble und one.com nach 48 h fehlerfreiem Betrieb (FR-011).

## Tasks
- [x] T001 Alte URLs auslesen, Weiterleitungsseiten (FR-005)
- [x] T002 `CNAME`, alle Vorschau-URLs auf theresalou.com (FR-006), `robots.txt`, `sitemap.xml` (FR-008)
- [x] T003 Schritt 1 Website (26.12.: DNS bei one.com, Domain verifiziert, HTTPS aktiv) und Schritt 2 Brevo
- [ ] T004 Schritt 3 Mail: Backup (one.com Backup & Restore oder Apple-Mail-Export) in Theresas OneDrive, dann iCloud-Einträge bei one.com, one.com-MX/SPF in den Standard-Einstellungen aus
- [ ] T005 Schritte 4–5, danach Prüfung SC-001 bis SC-004
