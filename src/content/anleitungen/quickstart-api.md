---
title: "Quickstart: Deine erste API-Abfrage in 10 Minuten"
description: "In zehn Minuten rufst du deine ersten Datensätze aus der BayernCloud Tourismus ab: Konto, Token, ein Aufruf, ein Ergebnis. Für Einsteigerinnen und Einsteiger ohne Vorkenntnisse."
order: 0
---

## In Kürze

Hier holst du deine ersten Datensätze über die API der BayernCloud Tourismus ab: mit einem Konto, einem Token und einem Aufruf. Am Ende hast du eine Liste mit Touren, die du in deiner eigenen Anwendung weiterverwenden kannst. Die Seite setzt nichts voraus außer einem Browser und, für die Variante mit dem Terminal, einem Rechner mit `curl`.

## Dein Ziel

Du willst wissen, wie die Abfrage funktioniert, bevor du dich an eine Einbindung machst. Deshalb rufst du in diesem Quickstart genau einen Endpunkt ab, siehst zehn Datensätze und liest den Aufbau der Antwort. Alles Weitere (Filter, Paging, eigene Felder) baut auf diesem einen Aufruf auf.

## Was du brauchst

- **Ein Konto bei der BayernCloud Tourismus.** Die Registrierung steht Unternehmen, Verbänden, Vereinen, öffentlich-rechtlichen Einrichtungen und Körperschaften offen, nicht Verbraucherinnen und Verbrauchern. Du gibst Vor- und Nachname, E-Mail-Adresse, die vollständige Adresse deiner Organisation und deine Nutzergruppe an. Nach dem Absenden bekommst du eine E-Mail mit einem Bestätigungslink; erst mit dem Klick darauf ist das Konto aktiv.
- **Ein API-Token.** Die API wird auf Antrag freigeschaltet, die BayTM prüft dafür deine Angaben zu Name, Organisation, E-Mail-Adresse und Anschrift. Nach der Freischaltung findest du dein persönliches API-Token im Benutzermenü der BayernCloud.
- **Kein Budget.** Die Nutzung der Plattform und der API ist kostenlos.

<!-- OFFEN (Redaktion): Die Nutzungsbedingungen nennen keine festen Grenzwerte für Abfragen. Veröffentlicht sind nur die Regeln: Anfragen dürfen die Plattform nicht überlasten (§ 18 Abs. 3), und die BayTM kann den Datenaustausch mengenmäßig begrenzen (§ 16 Abs. 3). Sobald es Zahlen gibt, hier ergänzen. -->

## Schritt 1: Registrieren und freischalten lassen

1. Öffne [data.bayerncloud.digital](https://data.bayerncloud.digital) und wähle **Registrieren**.
2. Trage Name, E-Mail-Adresse, die Adresse deiner Organisation und deine Nutzergruppe ein (Entwickler, Start-up, Leistungsträger, Destination oder Verband, kommerzielles Unternehmen).
3. Öffne die Bestätigungs-E-Mail und klicke den Link.
4. Beantrage die API-Freischaltung. Direkt nach der Registrierung kannst du dich dafür an das Team Digitalisierung wenden: [bayerncloud@bayern.info](mailto:bayerncloud@bayern.info). Nenne dabei deine Organisation und deinen Anwendungsfall.
5. Nach der Freischaltung öffne dein Profil und kopiere dein API-Token unter **API Token**.

Der Token ist personalisiert und gehört nur dir. Gib ihn nicht weiter und lege ihn nicht in eine öffentliche Website oder ein öffentliches Repository.

## Schritt 2: Den richtigen Endpunkt finden

Die API liefert Daten über Endpunkte. Jeder Endpunkt ist eine Sammlung, etwa „Open Data Touren" oder „Open Data Orte". Die Liste aller Endpunkte bekommst du selbst über die API:

```bash
curl -H "Authorization: Bearer DEIN_TOKEN" \
  "https://data.bayerncloud.digital/api/v4/endpoints?page[size]=100&page[number]=1"
```

In der Antwort steht unter `@graph` ein Eintrag pro Endpunkt mit `dc:slug` (z. B. `list_tracks`), `title` und der `@id`. Diese `@id` brauchst du im nächsten Schritt. Eine Übersicht der wichtigsten Endpunkte findest du auch auf der Seite [API](/daten-nutzen/api/).

## Schritt 3: Deine erste Abfrage

Für den ersten Aufruf nehmen wir den Endpunkt „Open Data Touren". Er enthält Touren, die unter einer offenen Lizenz stehen.

```bash
curl -H "Authorization: Bearer DEIN_TOKEN" \
  "https://data.bayerncloud.digital/api/v4/endpoints/58056461-59dc-42e2-9025-3c16ce6968d7?page[size]=10&page[number]=1"
```

Ersetze `DEIN_TOKEN` durch dein Token aus Schritt 1. Die beiden Parameter am Ende steuern, wie viel du bekommst: `page[size]=10` liefert zehn Datensätze, `page[number]=1` die erste Seite.

**Ohne Terminal:** Den Aufruf kannst du auch im Browser testen. Hänge den Token als Parameter an die Adresse:

```
https://data.bayerncloud.digital/api/v4/endpoints/58056461-59dc-42e2-9025-3c16ce6968d7?page[size]=10&page[number]=1&token=DEIN_TOKEN
```

Nutze diese Form nur zum Testen. Die Adresse mit Token landet sonst in der Verlaufsanzeige deines Browsers.

## Schritt 4: Die Antwort lesen

Die Antwort ist JSON-LD, also JSON mit Linked-Data-Feldern. Drei Teile sind wichtig:

| Feld | Inhalt |
| --- | --- |
| `@graph` | Die eigentlichen Datensätze, hier zehn Touren. Jede hat eine `@id`, einen `name`, eine Beschreibung und Geo-Koordinaten. |
| `meta` | `total` (wie viele Datensätze der Endpunkt insgesamt enthält) und `pages` (wie viele Seiten es bei deiner Seitengröße gibt). |
| `links.next` | Die Adresse der nächsten Seite. Fehlt sie, bist du am Ende. |

Mit `jq` siehst du nur die Namen:

```bash
curl -s -H "Authorization: Bearer DEIN_TOKEN" \
  "https://data.bayerncloud.digital/api/v4/endpoints/58056461-59dc-42e2-9025-3c16ce6968d7?page[size]=10&page[number]=1" \
  | jq -r '.["@graph"][].name'
```

Dein Ergebnis: eine Liste mit zehn Tourennamen. Das ist der Moment, in dem die API für dich „funktioniert".

## Schritt 5: In Python oder JavaScript übernehmen

Die gleiche Abfrage in Python:

```python
import urllib.request

TOKEN = "DEIN_TOKEN"
url = ("https://data.bayerncloud.digital/api/v4/endpoints/"
       "58056461-59dc-42e2-9025-3c16ce6968d7?page[size]=10&page[number]=1")

req = urllib.request.Request(url, headers={"Authorization": f"Bearer {TOKEN}"})
with urllib.request.urlopen(req) as response:
    data = response.read()

print(len(data), "Bytes empfangen")
```

Speichere den Token in einer Umgebungsvariablen statt im Quelltext.

## Dein Ergebnis

Du hast ein Konto, einen Token und einen Endpunkt abgefragt. Die Antwort hast du gelesen und weißt, wie du die nächste Seite holst (`page[number]=2`). Mehr brauchst du nicht, um mit der API zu arbeiten.

## Fehler, die dir begegnen können

| Fehler | Ursache | Lösung |
| --- | --- | --- |
| `401` mit `invalid or missing authentication token` | Token fehlt, ist falsch oder noch nicht freigeschaltet. | Token aus dem Profil kopieren, im Header `Authorization: Bearer …` senden. |
| Leere Antwort oder `404` | Die Endpunkt-ID ist falsch oder gehört nicht zu deiner Freischaltung. | ID aus der Endpunktliste in Schritt 2 kopieren. |
| Antwort wird langsam | `page[size]` ist sehr groß. | Mit 10 bis 100 anfangen und die Größe erst später erhöhen. |

## Hilfe

- **Fragen zur Freischaltung oder zum Konto:** [bayerncloud@bayern.info](mailto:bayerncloud@bayern.info)
- **Fragen zum Token oder zu einem Endpunkt:** dieselbe Adresse, mit deiner Organisation und dem Endpunkt, um den es geht.
- **Rechtliches:** Die [Nutzungsbedingungen](https://data.bayerncloud.digital/static/terms_and_conditions) regeln Registrierung, API-Zugang und Lizenzierung der Daten.

## Wo es weitergeht

- **API-Übersicht:** [API](/daten-nutzen/api/) erklärt alle Endpunkte, Filter und das Paging.
- **Ohne Programmieren:** Die Anleitung [API zu Excel-Export](/docs/anleitungen/api-zu-excel-export) zeigt, wie du dieselben Daten direkt in Excel holst.
- **Daten mit Lizenz:** Zu jedem Datensatz gehört eine Lizenz (z. B. CC0 oder CC BY). Sie steht im Datensatz und sagt dir, was du mit den Daten tun darfst.
