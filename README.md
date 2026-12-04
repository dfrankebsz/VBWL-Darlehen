# KreditCampus – ReLoop Academy

Interaktiver Lernkurs „Darlehen und Kreditsicherheiten“ für Jahrgang 13. ReLoop Bikes GmbH ist ein fiktiver Leipziger Fahrrad- und Lastenradbetrieb. Die Aufgaben verwenden neu entwickelte Fälle und Zahlen, keine aktuellen Kreditangebote. Das Projekt ist als vollständiges GitHub-/Netlify-Repository aufgebaut.

## 1. Deployment auf Netlify (ohne Supabase)

1. Entpacken Sie das ZIP-Archiv. Laden Sie **den gesamten Inhalt des entpackten Ordners** in den Stamm eines neuen GitHub-Repositories hoch (nicht die ZIP-Datei selbst). Prüfen Sie, ob `netlify.toml`, `package.json`, `public/`, `netlify/functions/`, `lib/` und `tests/` enthalten sind. GitHub-Desktop oder die Kommandozeile sind ebenfalls geeignet.
2. In Netlify: **Add new project / Import an existing project → GitHub**. Wählen Sie das Repository. Base directory leer lassen. Build command `npm run build`, Publish directory `public`, Functions directory `netlify/functions`. Diese Einstellungen stehen bereits in `netlify.toml` und werden normalerweise automatisch erkannt. Node.js 22 (mindestens 22.12) ist eingestellt.
3. Unter **Project configuration → Environment variables** den Lehrercode setzen (Abschnitt 2). Die Variable muss für Functions verfügbar sein; setzen Sie sie nur für die gewünschten Deployment-Kontexte (vorzugsweise Production). Niemals echte Codes im GitHub-Repository ablegen. Nach Änderungen am Code neu deployen.
4. **Deploy project**. Netlify installiert die Abhängigkeit `@netlify/blobs` und veröffentlicht das Frontend zusammen mit der Function `api`. Die Daten werden bei der ersten Registrierung automatisch im site-wide Store `kredit-campus-v1` erstellt. Es sind kein SQL-Editor, keine Supabase-Instanz, kein externer Datenbankschlüssel, keine AUTH-Variable und keine manuelle Datenbankinitialisierung erforderlich.
5. Öffnen Sie die veröffentlichte HTTPS-Adresse. Prüfen Sie zuerst mit fiktiven Konten die Registrierung, Speicherung, das erneute Anmelden auf einem zweiten Gerät, die Klassenabgrenzung und den Lehrerbereich. Erst anschließend die Schüler einladen.

### 2. Lehrercode einrichten

**Empfohlen: Klassenspezifische Codes** (getrennte Lehrerzugänge). Name der Umgebungsvariable: `TEACHER_CODES`. Wert: JSON-Objekt mit Klassennamen und jeweils selbst gewählten geheimen Codes. Beispiel (unbedingt durch eigene zufällige Codes ersetzen):

```json
{"BG13A":"HIER-EINEN-LANGEN-ZUFALLSCODE-A","BG13B":"HIER-EINEN-ANDEREN-ZUFALLSCODE-B"}
```

Alternativ: `TEACHER_CODE` mit einem einzigen mindestens 8 Zeichen langen, besser langen zufälligen Code. Dieser allgemeine **Lehrerregistrierungscode** ermöglicht es seiner Inhaberin/seinem Inhaber, Lehrerkonten für beliebige Klassen anzulegen. `TEACHER_CODES` hat Vorrang, falls beide Variablen gesetzt sind. Ohne einen gültigen Code sind Lehrerregistrierungen gesperrt; Schülerregistrierungen und Gastmodus bleiben möglich. Der Lehrercode ist nur bei der Registrierung einer Lehrkraft nötig, nicht beim normalen Login. Ein Lehrerkonto ist an genau eine Klasse gebunden; für mehrere Klassen sind getrennte Lehrerkonten nötig. Eine Änderung des Codes verhindert nur neue Registrierungen mit dem alten Code und deaktiviert keine bestehenden Lehrerkonten.

**Lehrerzugang:** Anmelden → Registrieren → Rolle „Lehrkraft“ → Klasse, Nickname, Passwort, Lehrercode. Die Klasse muss identisch mit der Eingabe der Schülerinnen und Schüler sein (Groß-/Kleinschreibung wird vereinheitlicht, z. B. `BG13A`). Klassenbezeichnung: 2–24 Zeichen aus A–Z, 0–9, Bindestrich, Unterstrich. Schüler registrieren sich ohne Lehrercode. Nicknamen sind je Klasse und Rolle eindeutig. Passwort mindestens 8 Zeichen, möglichst länger. Verwenden Sie keine Klarnamen. Bei einer frei eingegebenen Klasse kann eine Person auch einen falschen Klassennamen wählen; es gibt bewusst keinen geheimen Schülercode und keine automatische Identitätsprüfung.

## 3. Funktionen des Lernkurses

- 8 nummerierte Kapitel, 62 sichtbare Aufgaben (57 regulär, 5 Bonus), davon 9 im Abschlusstest. AFB-Angabe an jeder Aufgabe. Entsprechend der jüngsten didaktischen Vorgabe liegt der Schwerpunkt auf AFB II und III; das frühere feste Verhältnis 25/50/25 wurde nicht beibehalten. Die prozentuale Verteilung wird in der Oberfläche nicht angezeigt.
- Kreditsicherheiten: 9 reguläre Aufgaben + 1 Bonus, darunter ein Fallblatt mit sechs Kreditfällen, eine Fehleranalyse und eine Besitz-/Eigentumsaufgabe, rechtliche Grundlagen, Eigentum/Besitz, Grundschuld/Hypothek, Bürgschaft und Blankokredit.
- Grundbegriffe, Auszahlung/Disagio; Darlehensarten und Tabelleninterpretation; vollständige Tilgungspläne; anfänglicher Effektivzins; Liquidität und Erfolgsbelastung; komplexer Vergleich mit ReLoop-Fall.
- Einfachauswahl, Zuordnung per Drag-and-drop oder Auswahlfeld/Tap, numerische Eingabefelder, interaktive Tilgungstabellen, Freitext zur Selbstkorrektur. Alle Aufgaben eines Kapitels sind untereinander sichtbar, einzeln prüfbar und nummeriert (z. B. 4.1, 4.2). Das Aufgabenverzeichnis scrollt zur gewünschten Aufgabe statt eine Einzelansicht zu öffnen.
- Deutsches Zahlenformat, ganze Euro bzw. zwei Nachkommastellen; kaufmännische Rundung und Ausgleich der Restschuld in der Schlussrate. Numerische Lösungen werden pro Feld geprüft. Freitext wird nicht automatisch bewertet, sondern nach eigenem Vergleich mit Musterlösung abgehakt. Die Musterlösung ist nach Bestätigung jederzeit abrufbar.
- Interaktive SVG-Schaubilder, Darlehensdiagramme mit Reglern für Nennbetrag, Zins und Laufzeit, Disagio-Labor. Glossar mit 23 Fachbegriffen, acht Kompetenzen zur Selbsteinschätzung (1–5, abhakbar und wieder öffnbar).
- XP, Level, Auszeichnungen, Shop mit 16 Gegenständen (5 Avatare, 5 Outfits, 6 Begleiter einschließlich „ohne Begleiter“); ausgerüsteter Avatar im Kopfbereich; XP werden je Aufgabe nur einmal vergeben. Nach Lösungseinblick und bei Selbstbewertung reduzierte XP. Einkäufe werden vom verfügbaren XP-Guthaben abgezogen, ändern das erreichte Level aber nicht.
- Gastmodus speichert lokal; registrierte Konten speichern Entwürfe und geprüfte Antworten, XP, Ausrüstung und Checkliste geräteübergreifend. Gastantworten können bei der Schülerregistrierung in das neue Konto übernommen werden (XP werden neu berechnet, erworbene Gegenstände nur übernommen, soweit das Guthaben reicht). Lokaler Gastfortschritt und Online-Konto bleiben sonst getrennt. Bei einem Geräte-Konflikt lädt der Kurs den aktuellen Stand; die Eingabe ggf. nochmals überprüfen. Vor einem Gerätewechsel die Anzeige „gespeichert“ bzw. die Antwortprüfung abwarten.
- Lernportfolio als direkt erzeugtes A4-PDF: bearbeitete Aufgaben, Aufgabenangaben, eigene Antworten, Prüfstatus und Selbsteinschätzung. Auch gespeicherte Entwürfe und falsche Antworten sind enthalten; Musterlösungen werden nicht automatisch exportiert. Deutsche Umlaute, € sowie · und ÷ werden unterstützt; außerhalb der Standard-PDF-Schrift liegende Sonderzeichen können vereinfacht dargestellt werden. Kein externer PDF-Dienst.
- Lehrerbereich: Schülerkonten der eigenen Klasse, erledigte Aufgaben, XP, Teststand, Aktivität, Detailansicht mit Antworten und PDF, individueller Reset, Klassenreset, Kontolöschung und Passwort-Reset. Temporäres Passwort wird einmal angezeigt und muss beim nächsten Login geändert werden. Fortschritt löschen bedeutet auch XP, Gegenstände und Selbsteinschätzung löschen. Konten bleiben beim Klassenreset bestehen.

### Übernommene Ergänzungen aus Version 1.1

- Systematik der Kreditsicherheiten als Baum und Vergleichstabelle einschließlich BGB-Verweisen. Virtuelle Live-Demonstration mit vier Phasen (vor Aufnahme, laufender Kredit, Rückzahlung, alternativ Zahlungsausfall) und vier Absicherungsformen. Vergleich Sicherungsübereignung/Verpfändung und Grundschuld/Hypothek.
- Fehlersuche mit sechs zu korrigierenden Aussagen sowie eine vertiefende Beurteilung. Diese Aufgaben nutzen weiterhin die bestehende XP-, Prüf- und PDF-Logik.
- Übersicht zu Aufwand/Auszahlung und interaktives Vergleichslabor für alle drei Darlehensarten: Nennbetrag, Zinssatz, Disagio, Laufzeit und Betrachtungsjahr sind veränderbar. Abschreibung über acht Jahre, auch nach Kreditende. Identische Konditionen, Auszahlung entspricht Anschaffungskosten; Rundung auf volle Euro.
- Aktualisierung eines bestehenden Deployments: Dateien im bisherigen Repository ersetzen und neu deployen. Bestehende Aufgaben-IDs, Speicherstruktur und Netlify-Blobs-Konfiguration sind unverändert. Kein neuer Lehrercode und keine Migration erforderlich. Die Zahl der verfügbaren Aufgaben und damit der Prozentwert des Lernfortschritts ändert sich. Die Demonstrationen selbst zählen nicht als Aufgaben; die verknüpften Übungen werden gespeichert.

### Version 1.2 – prüfungsnaher Kernkurs (04.12.2026)

| Kapitel | Regulär | Bonus |
|---|---:|---:|
| 1. Grundbegriffe der Fremdfinanzierung | 4 | 0 |
| 2. Kreditsicherheiten | 9 | 1 |
| 3. Kredit- und Darlehensarten | 7 | 1 |
| 4. Zins- und Tilgungspläne | 9 | 1 |
| 5. Anfänglicher Effektivzins | 4 | 1 |
| 6. Liquiditäts- und Erfolgsbelastung | 7 | 0 |
| 7. Komplexer Darlehensvergleich | 8 | 1 |
| 8. Abschlusstest | 9 | 0 |
| **Gesamt** | **57** | **5** |

- Aufgabenanzahl gegenüber Version 1.1 halbiert. Isolierte Definitionsabfragen und redundante Fälle entfallen; mehrschrittige Rechnungen, vollständige Tilgungspläne und Beurteilungen bleiben im Zentrum. Zwei neue zusammenhängende Aufgaben ersetzen kleinteilige Einzelübungen. Die beiden grundlegenden Zuordnungsaufgaben bleiben wegen ihrer direkten Anbindung an die Schaubilder erhalten. Erklärungen, Rechenlabore, Glossar, XP-Shop und Selbsteinschätzung bleiben erhalten.
- Reihenfolge anhand des Skripts „Darlehen_2026_Skript.pdf“: Grundbegriffe (S. 2), Kreditsicherheiten (S. 3–6), Darlehens-/Kreditarten (S. 7–8), Zins- und Tilgungspläne / Vergleich und Vor- und Nachteile (S. 10–20), Effektivzins (S. 22–27), Liquidität/Erfolg und komplexer Vergleich (S. 28–36), Abschlusstest.
- Die Aufgaben sind fortlaufend untereinander angeordnet. Eingaben in unterschiedlichen Aufgaben werden separat gespeichert; Prüfen, Lösung anzeigen und Selbstkorrektur aktualisieren nur die betreffende Aufgabe. Die eingebundenen Schaubilder bleiben dabei erhalten.
- Update auf demselben Netlify-Projekt: Dateien ersetzen und neu deployen. Keine neuen Umgebungsvariablen oder Datenbankmigration. Die IDs unveränderter Aufgaben bleiben bestehen. Die 64 nicht mehr sichtbaren Aufgaben aus v1.1 bleiben in der internen Aufgabenbank zur Zuordnung historischer Antworten. Alte Antworten, XP und erworbene Gegenstände bleiben erhalten; bereits bearbeitete entfernte Aufgaben erscheinen im PDF-Portfolio und in Lehrerdetails als Archiv. Sie zählen nicht mehr zur aktuellen Fortschrittsquote; diese kann sich beim Update ändern. Neue Aufgaben haben neue IDs. Für neue Konten stehen nur die 62 Aufgaben des Kernkurses in der Oberfläche zur Verfügung. Beim Zurücksetzen des Fortschritts werden auch alte Daten gelöscht.
- Vor dem Aktualisieren sollen alle Nutzer ihre Antworten speichern. Wie bisher nach Gerätewechsel auf gespeicherten Stand achten; ein paralleler Bearbeitungskonflikt erfordert ggf. erneutes Prüfen der Eingabe.

## 4. Technische Architektur, Datenschutz und Betrieb

- Frontend: HTML/CSS/ES-Module ohne Framework, externe Schriften, Tracker oder externe CDNs. Responsive Layout mit Touch-/Tastatur-Alternativen. Keine zusätzlichen App-Stores nötig. Moderne Browser mit JavaScript und Cookies (Safari, Chrome, Edge, Firefox).
- Backend: `netlify/functions/api.mjs` öffnet den Store mit starker Konsistenz und Region `eu-central-1` (Frankfurt). `lib/service.mjs` führt die Konto-/Klassenprüfung aus. Passwort-Hashes mittels Node-scrypt und individueller zufälliger Salt; zufällige serverseitige Sitzungen mit gehashten Tokens, HttpOnly-/SameSite-Cookies, in Produktion Secure. Kein zentrales AUTH-Geheimnis. Anmeldeversuche sind pro Konto und IP begrenzt. Keine Speicherung von Klartextpasswörtern. Pro Konto ein JSON-Blob; konditionale Writes mit ETag und Revisionsnummer reduzieren Überschreiben durch parallele Geräte. Für normale Klassengrößen konzipiert, kein transaktionales Noten-/Prüfungssystem.
- Der Speicherort für Blobs ist Frankfurt. **Das ist keine Zusicherung einer ausschließlich europäischen Verarbeitung.** Netlify Functions laufen je nach Tarif und Einstellungen standardmäßig möglicherweise in den USA. Prüfen Sie vor der Nutzung mit echten Schülerdaten die Datenschutzanforderungen Ihrer Schule, den Auftragsverarbeitungsvertrag, Datenübermittlungen, Logs, ggf. Funktionsregion EU (Frankfurt: `fra`, je nach Tarif verfügbar), Kosten/Quoten und Löschkonzept. Lehrkraft bzw. Schulträger müssen Freigabe und Datenschutzhinweise vervollständigen. Nickname, Klasse, Fortschritt, Antworten, Zeitstempel und Login-Daten können personenbezogene Daten sein. Keine Klarnamen oder sensiblen Daten eingeben. Kein automatischer Ablauf für Lernkonten; diese am Ende des Schuljahres über den Lehrerbereich löschen. Alte Rate-Limit-Einträge (`limits/`), nicht mehr benötigte Lehrerkonten und ggf. Backup-/Providerlogs sind vom Betreiber gemäß Löschkonzept zu bereinigen. Sitzungen verfallen nach 30 Tagen; ältere Sitzungen werden bei erneuter Anmeldung bereinigt.
- Netlify-Deploy-Previews: Produktionscodes nicht an Preview-Kontexte weitergeben. Site-wide Store gilt über Deploys hinweg; daher Vorschau-Deploys nicht öffentlich für echte Konten nutzen bzw. eine separate Testsite anlegen. Ein neuer Deploy löscht die Daten nicht. Eine Änderung der Speicherregion migriert bestehende Daten nicht.
- Musterlösungen sind für Lernende absichtlich im Frontend verfügbar. Der Abschlusstest ist eine formative Selbstkontrolle, keine manipulationssichere Klausur. Freitext wird ausschließlich selbst bewertet, XP sind Lernmotivation, keine Noten. Das System prüft objektive Aufgaben serverseitig bei Online-Konten. Eine individuelle Sicherheitsprüfung vor Schuleinsatz wird empfohlen.

## 5. Lokal testen / warten

Mit Node.js ab 22.12:

```sh
npm install
npm run build
npm test
```

Netlify-Entwicklungsumgebung: `npx netlify-cli dev` (ggf. lokale `.env` mit Testcode aus `.env.example` anlegen). Ohne Netlify-Dienst lässt sich die Oberfläche mit einem flüchtigen Mock-Store testen:

```sh
node tests/dev-server.mjs
```

Dann `http://127.0.0.1:8765` öffnen. Der Mock-Lehrercode ist `Local-Test-Code-123`, **nur lokal**. Alle Mock-Konten gehen beim Beenden verloren. Der Mock-Server wird nicht als Teil der Website veröffentlicht.

Dateien: `public/course.mjs` enthält Definitionen, Aufgaben und Musterlösungen; `public/engine.mjs` Bewertungslogik, XP und Checkliste; `public/visuals.mjs` Schaubilder und Avatare; `public/app.mjs` UI; `public/pdf.mjs` Portfolio; `lib/service.mjs` Backend; `netlify/functions/api.mjs` Netlify-Adapter. Bei Änderungen Aufgaben-IDs stabil halten, damit vorhandene Fortschritte zugeordnet bleiben. Alle Tests nach Änderungen ausführen. Die Version der Blobs-Bibliothek ist festgesetzt; die Paketinstallation muss beim Netlify-Build erfolgen (kein `node_modules` und kein erzeugtes Lockfile im ZIP).

### Prüfnachweis (Stand 04.12.2026)

- Inhaltsprüfung: alle 62 sichtbaren Aufgaben technisch geprüft, Kapitelreihenfolge, AFB-Kennzeichnung und 11 Tilgungspläne geprüft. Erweiterungstests prüfen die Besitz-/Eigentumsphasen, die Jahreswerte sowie die vollständige Verteilung von Disagio und AfA für sämtliche Reglerkombinationen. Lokaler Oberflächentest mit simuliertem Gast-Backend in Desktop- und Mobilansicht. Testdaten: korrekte Antworten werden akzeptiert, leere Antworten werden nicht akzeptiert. Zahlenformat und XP-Logik getestet.
- Backend-Integrationstest mit lokalem MemoryStore: Registrierung, doppelte Nicknamen, getrennte Klassen, Lehrercodes, Sitzungsprüfung, Mehrgeräte-Login, Passwortwechsel/-Reset, XP, Klassenreset und Kontolöschung. Tests erfolgreich.
- Chromium-Oberflächentest bei Desktop- und Smartphone-Breite mit lokal eingebundener Oberfläche und Mock-Backend: Version 1.2: fortlaufende Aufgabenliste, getrennte Eingabefelder und Radio-Gruppen, unabhängiger Entwurf mehrerer Aufgaben, Aufgabenprüfung, Musterlösungsdialog inklusive Abbruch, Selbstprüfung, Navigation, Tabellenlayout und horizontale Seitenbreite. Die Konten- und Klassenfunktionen wurden erneut per Backend-Test geprüft. Getestet ohne tatsächlichen Netz-Deploy; Browsernavigation zu lokalen URLs war in der Erstellungsumgebung gesperrt. Keine echten Android-/iOS-/Safari-Gerätetests durchgeführt. PDF programmgesteuert erzeugt; historische Einträge werden im Archivabschnitt exportiert.
- **Nicht getestet:** tatsächlicher Netlify-Build und Live-Blobs-Verbindung. npm-Registry war in der Erstellungsumgebung nicht erreichbar. Die API-Verwendung und Paketversion entsprechen der verfügbaren Netlify-Dokumentation und dem Changelog; vor Nutzung den Live-Smoke-Test aus Abschnitt 1 durchführen.

## 6. Fachliche Grundlage und KI-Nachweis

Fachlicher Rahmen: aktualisiertes Skript „Darlehen_2026_Skript.pdf“ und ursprüngliches Skript „Darlehen_2025_Skript(1).pptx“, „Darlehen_Übung_Lös(1).docx“, korrigierte Übungsaufgaben und komplexes Musterbeispiel (Word und PowerPoint). Die bisherigen Präzisierungen zu Kreditsicherheiten, Disagio, jährlichem Schuldendienst, Zinsrechnung, Erfolgsbelastung und schulischem anfänglichem Effektivzins wurden berücksichtigt. Die Aufgaben verwenden andere Beträge und Fälle. Die Grundschuld/Hypothek-Darstellung ist bewusst auf Prüfungsniveau reduziert; die Verwertung setzt die jeweiligen gesetzlichen/vertraglichen Voraussetzungen voraus. Für Bilanzierungsrechnungen wird aktiviertes und linear verteiltes Disagio ausdrücklich unterstellt. Keine exakte gesetzliche Effektivzins- oder IRR-Rechnung. Keine unüberprüften realen Kreditangebote. Ursprüngliche Bilder aus dem Skript wurden wegen der Veröffentlichung über GitHub nicht übernommen; die Oberfläche verwendet eigene SVG-Schaubilder und systemseitige Icons/Emoji.

KI-Nachweis wie gewünscht am Ende der Website (03.12.2026 und 04.12.2026, ChatGPT GPT-6.2). Die Lehrkraft muss vor Veröffentlichung die eigene fachliche und redaktionelle Prüfung sowie die finale Auswahl bestätigen. Weiterführende Informationen:

- BGB: https://www.gesetze-im-internet.de/bgb/
- Netlify Blobs: https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- Netlify Functions: https://docs.netlify.com/build/functions/get-started/
- Functions-Regionen: https://docs.netlify.com/build/functions/configuration/
- Blobs Changelog: https://github.com/netlify/primitives/blob/main/packages/blobs/CHANGELOG.md
- Orientierungsrahmen gKI Universität Hamburg: https://www.uni-hamburg.de/lehre-navi/lehrende/orientierungsrahmen-gki
