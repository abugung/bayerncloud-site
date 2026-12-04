---
title: "Events im Tourismusgebiet Chiemsee-Alpenland um die Weihnachtszeit"
description: "Events im Tourismusgebiet Chiemsee-Alpenland um die Weihnachtszeit, ohne Führungen & Besichtigungen, Märkte und Gesundheit & Wellness"
endpoint: "{BASE_URL}/endpoints/list_events"
method: "POST"
order: 8
---

- **Endpunkt:** Alle Open Data Events -> list_events
- **Tourismusgebiet:** Chiemsee-Alpenland -> f57cd6de-5eec-455c-bfc5-16e170b6b8e2
- **Ausgeschlossen:** Märkte -> 0b8c80cf-1b3d-4729-afeb-e4b9fb916196
- **Ausgeschlossen:** Gesundheit & Wellness -> 97f2ea70-dd4c-4fb6-ab34-7e644b0d40ca
- **Ausgeschlossen:** Führungen & Besichtigungen -> 5dd750d8-8aeb-4f5b-9326-6afa8ceeee7e

```json
{
  "include": "dc:additionalInformation,location,image",
  "include": "",
  "filter": {
    "classifications": {
      "in": {
        "withSubtree": [
          "f57cd6de-5eec-455c-bfc5-16e170b6b8e2"
        ]
      },
      "notIn": {
        "withSubtree": [
          "0b8c80cf-1b3d-4729-afeb-e4b9fb916196,97f2ea70-dd4c-4fb6-ab34-7e644b0d40ca,5dd750d8-8aeb-4f5b-9326-6afa8ceeee7e"
        ]
      }
    },
    "attribute": {
      "eventSchedule": {
        "in": {
          "min": "2025-12-05"
        }
      }
    }
  },
  "page": {
    "size": 10,
    "number": 1
  }
}
```

**Hinweis:** Der Filter schließt Events der Kategorien Märkte, Gesundheit & Wellness sowie Gesundheit & Wellness aus. Zusätzlich wird über den Attribut-Filter `eventSchedule` nur nach Events ab dem 05.12.2025 gefiltert.
