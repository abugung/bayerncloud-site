---
title: "Verlinkte Bilder"
description: "Datensätze mit Open Data-Bildern abrufen"
endpoint: "{BASE_URL}/endpoints/3915d94b-0786-4b7f-913c-beea28eedac1"
method: "POST"
order: 3
---

- **Gespeicherte Suche:** Alle Open Data Datensätze -> 3915d94b-0786-4b7f-913c-beea28eedac1
- **Klassifizierung:** Open Data Lizenzen → 5ccc11a8-75cc-4fd5-ba03-1b6d638ce998

```json
{
  "filter": {
    "linked": {
      "image": {
        "dc:classification": {
          "in": {
            "withSubtree": [
              "5ccc11a8-75cc-4fd5-ba03-1b6d638ce998"
            ]
          }
        }
      }
    }
  }
}
```
