# Feature Specification: Umzug von theresalou.com auf die neue Website

**Feature Branch**: `004-domain-umzug`

**Created**: 2026-12-21

**Status**: Draft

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
2. **Given** eine Brevo-Mail, **When** sie verschickt wird, **Then** besteht sie SPF/DKIM/DMARC (Brevo-Einträge übernommen).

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
- **FR-005**: Für die wichtigsten alten URLs MÜSSEN Weiterleitungsseiten angelegt werden (kleine HTML-Datei mit `meta refresh` und `rel=canonical`, da GitHub Pages keine Server-Weiterleitungen kann). [NEEDS CLARIFICATION: Liste der alten URLs – lese ich von der alten Seite aus, sobald du ok sagst.]
- **FR-006**: Alle Vorschau-URLs (`theresalouwebsite.github.io/Newwebsite/`) in `brevo/*.html`, README und Brevo-Formular MÜSSEN auf `https://theresalou.com/` umgestellt werden.
- **FR-007**: Impressum und Datenschutz MÜSSEN vor dem Umzug echte Texte enthalten (keine gelben Platzhalter), da die Seite dann öffentlich unter der Domain läuft.
- **FR-008**: `noindex` darf nur auf Seiten bleiben, die nicht in Suchmaschinen sollen; eine `sitemap.xml` und `robots.txt` SOLLEN angelegt werden.
- **FR-009**: Domain-Anbieter heute: [NEEDS CLARIFICATION: Wo liegt theresalou.com aktuell – one.com, Vsble oder woanders? Wird sie zu INWX transferiert oder bleibt sie und nur DNS wird geändert?]
- **FR-010**: Mail-Anbieter: [NEEDS CLARIFICATION: Wo liegt das Postfach studio@theresalou.com – one.com, Microsoft 365 oder woanders?]
- **FR-011**: Alte Seite: [NEEDS CLARIFICATION: Läuft sie bei Vsble? Wann darf sie gekündigt werden?]

## Success Criteria *(mandatory)*

- **SC-001**: `https://theresalou.com` und `https://www.theresalou.com` zeigen die neue Seite mit gültigem Zertifikat.
- **SC-002**: Testmail an studio@theresalou.com kommt an; Brevo-Testanmeldung läuft komplett über theresalou.com.
- **SC-003**: Keine Ausfallzeit der Mail; Website-Ausfall höchstens während der DNS-Umstellung.
- **SC-004**: Linkcheck auf der Live-Domain ohne Fehler.

## Assumptions

- DNS-Änderungen und Domain-Transfer macht Dennis in den Anbieter-Oberflächen; Claude liefert exakte Einträge und prüft danach mit `dig`/Browser.
- GitHub Pages ist für `main` / root eingeschaltet (Vorschau funktioniert).
- Keine Zugangsdaten im Chat oder Repo.
