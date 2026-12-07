# FinanzMission – Finanzierung, Leasing und Factoring

**Version 1.4 · 07.12.2026 · Wirtschaft (BG/FOS)**

Erweiterung der bereitgestellten FinanzMission-Netlify-Version 1.3. Die Original-ZIP enthält zwei Kapitel zu Finanzierungsarten, nicht den vollständigen Darlehens-Lernkurs. Beide Kapitel und die bisherigen Aufgaben-IDs bleiben erhalten. Die Erweiterung behandelt Leasing und Factoring sowie die für den Leasingvergleich benötigte Wiederholung von Darlehen; sie ersetzt keinen eigenständigen vollständigen Darlehenskurs.

## 1. Veröffentlichung oder Aktualisierung

1. ZIP entpacken. Den **Inhalt des entpackten Ordners** in das GitHub-Repository übernehmen (`public/`, `netlify/`, `tests/`, `netlify.toml`, `package.json`, `.gitignore`, `README.md`). Die `netlify.toml` liegt auf der obersten Repository-Ebene. Laden Sie nicht bloß die ZIP-Datei als einzelne Datei hoch.
2. In Netlify ein Projekt aus diesem Repository importieren oder das vorhandene Projekt aktualisieren. Die Einstellungen aus `netlify.toml` werden übernommen: Build `npm run build`, Publish `public`, Functions `netlify/functions`, Node.js 22.
3. Unter Environment variables in Netlify die Variable **`TEACHER_CODE`** im Functions-Scope anlegen (oder unverändert übernehmen). Verwenden Sie einen langen zufälligen geheimen Code mit mindestens 12 Zeichen, besser 20 oder mehr. Nicht in GitHub, Browserdateien oder `netlify.toml` speichern. Eine allgemeine AUTH-Variable ist nicht erforderlich.
4. Deployment auslösen. Netlify installiert `@netlify/blobs` aus `package.json`. Der Blob-Speicher `finanzmission-v1` wird beim Zugriff automatisch genutzt. Kein Supabase, keine SQL-Tabellen, kein manuelles Anlegen einer Datenbank.
5. Produktiv-HTTPS-URL öffnen und Abnahme durchführen (siehe unten). Nach einer Änderung des Lehrercodes erneut deployen.

**Bestehendes Projekt aktualisieren:** Verwenden Sie dasselbe Netlify-Projekt, wenn Konten, Antworten, XP und Gegenstände erhalten bleiben sollen. Speichername, Nutzer-IDs, Gast-Speicherschlüssel und bisherige Aufgaben-IDs wurden nicht geändert. Die bisherige Migration für ältere Kursversionen bleibt bestehen. Neue Aufgaben erhöhen den Nenner des Fortschritts. Die alte Kompetenzcheckliste bleibt als eigener Bereich erhalten; die neue Leasing-/Factoring-Checkliste hat neun Einträge. Keine Daten zurücksetzen. Ein neu angelegtes Netlify-Projekt hat dagegen einen eigenen Speicher; eine automatische projektübergreifende Übertragung ist nicht Bestandteil dieser Version.

Netlify-Dokumentation:
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- https://docs.netlify.com/build/functions/configuration/
- https://docs.netlify.com/build/functions/environment-variables/

## 2. Lernpfad und Inhalte

| Nr. | Kapitel | Regulär | Bonus |
|---|---|---:|---:|
| 1 | Finanzierungsarten unterscheiden und zuordnen (Bestand) | 43 | 1 |
| 2 | Finanzierungsarten beurteilen, inkl. Grundlagentest (Bestand) | 29 | 5 |
| 3 | Leasing: Grundlagen und Leasingarten | 8 | 1 |
| 4 | Leasing: Vertragsgestaltung | 12 | 1 |
| 5 | Leasing oder Kredit: Standardvergleich | 16 | 1 |
| 6 | Leasing oder Kredit: Sonderfälle | 20 | 1 |
| 7 | Leasing: Vor- und Nachteile beurteilen | 8 | 1 |
| 8 | Factoring: Liquidität aus Forderungen | 8 | 1 |
| 9 | Abschlusstest: Leasing und Finanzierungsvergleich | 16 | 0 |
| **Gesamt** | | **160** | **12** |

**Neu:** 88 reguläre Aufgaben (einschließlich 16 Testaufgaben) und 6 Bonusaufgaben. Alle sieben neuen Kapitel enthalten AFB I, II und III im Verhältnis 25/50/25 der regulären Aufgaben; Bonusaufgaben ausschließlich AFB II oder III. Diese Verteilung erscheint nicht in der Lernansicht. Die Aufgaben sind untereinander angeordnet. Theorie und Beispiele können nachgeschlagen werden; keine Zeitvorgaben. Der fiktive Unternehmensfall UrbanVolt AG in Leipzig bleibt der rote Faden. Rechenfälle verwenden eigens erstellte Zahlen statt der Original-Prüfungsfälle.

Fachbasis der Erweiterung: `Leasing_2026_Skript.pptx`, `Darlehen_2026_Skript.pptx` (insbesondere Ratentilgung, Annuität, Disagio, Effektivzins und Erfolgs-/Liquiditätswirksamkeit), `Leasing_GreenCold_Beispielaufgabe_und_Loesung.docx`, `Leasing_Uebungsaufgaben_mit_Musterloesungen.docx`. Factoring ist enthalten, weil es den Schluss des Leasing-Skripts bildet. Die Originalgrafiken werden nicht in einem öffentlich erreichbaren Projekt vervielfältigt; das vorhandene Design wird mit eigenen HTML-/CSS-Schaubildern und System-Icons fortgeführt. Die neuen Fälle sind als fiktive Lernfälle konzipiert. Rechtsgrundlage zur Effektivzinsangabe: https://www.gesetze-im-internet.de/pangv_2022/__16.html.

Die Berechnungen verwenden ausdrücklich das schulische Modell: Leasingobjekt wird bis zum Kauf dem Leasinggeber zugerechnet; lineare AfA, periodengerechte Verteilung des aktivierten Disagios über die Darlehenslaufzeit, ausgewiesene Eigenmittel als Auszahlung, Kaufoption als Auszahlung und anschließende AfA. Abschlussgebühren werden nur bei entsprechender Aufgabenannahme unmittelbar als Aufwand berücksichtigt. Der anfängliche Effektivzins ist die im Unterricht verwendete Näherung. Kein allgemeines Bilanzierungs- oder Steuerberatungsmodell.

**Aufgabentypen:** Einfach-/Mehrfachauswahl, Richtig/Falsch, Zuordnung und Reihenfolge mit Drag-and-drop bzw. Touch-/Tastaturalternativen, Zahlenwerte und ausfüllbare Rechentabellen mit Prüfung der einzelnen Werte, begründende Freitexte mit Selbstbewertung. Musterlösungen sind nach Rückfrage aufrufbar. Die Rechenlabore verändern Leasingfaktor und Grundmietzeit bzw. Eigenmittel und Kaufoption. Die Fälle und Lösungsschlüssel liegen bewusst im Browser; der Abschlusstest ist daher eine Lernkontrolle, keine manipulationssichere Klausur.

## 3. Lernbetrieb und Konten

- Gastmodus: ohne Anmeldung nutzbar; Lernstand bleibt lokal im Browser, wenn dieser Speicherung erlaubt. Keine automatische Geräteübertragung. Der Gastfortschritt kann bei Anmeldung in ein leeres Konto übernommen werden.
- Schüler: Klasse, selbstgewählter Nickname (kein Klarname) und Passwort (mindestens acht Zeichen). Nicknames sind innerhalb einer Klasse eindeutig; Klassenbezeichnung wird ohne Beachtung von Groß-/Kleinschreibung zugeordnet. Mit denselben Daten auf weiteren Geräten anmelden.
- Lehrer: Klasse und Lehrercode eingeben. Die Übersicht zeigt die ausgewählte Klasse, Grundlagentest, Leasingfortschritt und Leasingtest. Der gemeinsame Lehrercode berechtigt zur Verwaltung **jeder** Klasse dieses Projekts. Bei getrennten Lehrerberechtigungen getrennte Projekte oder eine erweiterte Rollenverwaltung einsetzen.
- Lehrkräfte können die Lernantworten einsehen, den Lernstand einzelner Schüler oder der gesamten ausgewählten Klasse zurücksetzen, Konten entfernen und temporäre Passwörter vergeben. Ein Klassenreset löscht Lernstand, XP, Gegenstände und Selbsteinschätzungen; Konten bleiben bestehen.
- XP werden je Aufgabe einmal vergeben. Bonusaufgaben bringen zusätzliche XP. 16 Gegenstände (Avatare, Outfits, Haustiere) stehen in der Galerie zur Verfügung; die Auswahl wird im Kopfbereich angezeigt. Neue Belohnungen und Abzeichen ergänzen die alten.
- Die zwei Kompetenzchecklisten sind getrennt auswählbar. Jede enthält neun Kompetenzen mit Bewertung von 1–5 und einem reversiblen Erledigt-Status.
- PDF: „Antworten / PDF“ → „PDF erstellen / drucken“ → „Als PDF speichern“ im Systemdialog. Auf iOS/iPadOS ggf. Druckvorschau und Teilen → In Dateien sichern. Bearbeitete Aufgaben, Entwürfe, Eingaben einschließlich Tabellen, Status und Selbsteinschätzung werden zusammenhängend ausgegeben; betrachtete Musterlösungen optional. Keine externe PDF-Datenübertragung.
- Automatische Speicherung mit Versionskontrolle. Bei Konflikten zwischen Geräten ungespeicherte Eingaben als PDF sichern, dann Serverstand laden; kein automatisches Zusammenführen widersprüchlicher Antworten.

## 4. Technische Prüfung

Node.js 22:

```bash
npm test
npm run build
node tests/local-preview.mjs
```

Die lokale Vorschau läuft auf `http://localhost:8765`. Ausschließlich für lokale Tests: Lehrercode `LocalPreview-Teacher-42`. Vorschau verwendet flüchtigen RAM-Speicher, nicht den produktiven Blob-Speicher. Alternativ `npm run preview` für den statischen Gastmodus.

`npm test` und `npm run build` wurden erfolgreich ausgeführt: acht automatisierte Tests (einschließlich Klassenisolation, geräteübergreifender Speicherung, Reset, Migration, neue Leasingtabellen und unabhängige Rechenkontrollsummen) sowie Inhaltsprüfung aller 172 aktiven Aufgaben. Browserprüfung wurde versucht, der lokale Seitenaufruf wurde durch die Testumgebung mit `ERR_BLOCKED_BY_ADMINISTRATOR` blockiert. Native mobile Browser, Druckdialog und produktiver Netlify-Dienst konnten daher nicht vollständig praktisch geprüft werden. Keine echte Veröffentlichung oder Verbindung mit einem produktiven Netlify-Konto vorgenommen. Abhängigkeit `@netlify/blobs` aus dem Bestand unverändert; tatsächliche Paketinstallation und Deployment erfolgen bei Netlify.

## 5. Abnahme vor dem Unterricht

- [ ] Produktiv-HTTPS-URL öffnen, Gastaufgaben lösen und erneut laden.
- [ ] Zwei Testkonten in unterschiedlichen Klassen registrieren, Fortschritt einschließlich Rechentabelle speichern und auf einem zweiten Gerät abrufen.
- [ ] Lehrerlogin und Klassentrennung mit Testdaten prüfen; Passwortreset, Einzelreset, Klassenreset und Kontolöschung testen.
- [ ] Mobilansicht, Touch-Zuordnung, Tabellen-Scroll, Schieberegler und PDF-Ausgabe auf tatsächlich genutzten Android-, Windows- und Apple-Geräten prüfen.
- [ ] Netlify-Function-Logs und Blob-Speicher kontrollieren. Kontingente und Kosten des gewählten Tarifs beachten.
- [ ] Fachliche/redaktionelle Endprüfung durch die Lehrkraft und datenschutzrechtliche Freigabe durch die Schule vornehmen.

## 6. Datenschutz und technische Grenzen

Die Anmeldung erfordert keine E-Mail-Adresse oder Klarnamen. Klasse, Nickname und Lernantworten können dennoch personenbezogene Daten sein. Die Schule muss Rechtsgrundlage, Auftragsverarbeitung, Speicherort/Datentransfers, Löschfristen, Verantwortlichen und Betroffenenrechte vor dem Einsatz prüfen und die Angaben im Footer ergänzen. Keine Klarnamen oder personenbezogenen Angaben in Antworten. Kein Tracking und keine externen Schriftarten. Externe Quellen nur über anklickbare Links. Konten nach vereinbarter Frist über Lehrerbereich löschen; keine automatische Aufbewahrungsfrist eingerichtet.

Das Backend verwendet einzelne Blob-Einträge je Benutzer, starke Lesekonsistenz, bedingte atomare Schreibvorgänge (ETag), Lernstandsversionen, scrypt-Passworthashes mit Salt, zufällige Sitzungs-Tokens und Secure-/HttpOnly-/SameSite-Cookies. Anmeldeversuche sind beschränkt. Eingaben werden serverseitig geprüft. Die Anwendung ist ein Lernwerkzeug und keine unabhängig auditierte Prüfungs-/Identitätsplattform. Eine unabhängige Sicherheits- und Datenschutzprüfung wurde nicht durchgeführt. Der KI-Nachweis steht mit Aktualisierungsdatum im Footer; die abschließende fachliche und redaktionelle Prüfung durch die Lehrkraft ist vor Freigabe vorzunehmen.
