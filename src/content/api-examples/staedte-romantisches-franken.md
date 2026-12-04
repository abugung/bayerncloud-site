---
title: "Städte in Romantischen Franken"
description: "Alle Städte und Gemeinden in der Region Romantisches Franken"
endpoint: "{BASE_URL}/endpoints/3915d94b-0786-4b7f-913c-beea28eedac1"
method: "POST"
order: 2
---

- **Gespeicherte Suche:** → Alle Open Data Datensätze -> 3915d94b-0786-4b7f-913c-beea28eedac1
- **Klassifizierung Tourismusregion:** Romantisches Franken → 987d4bd4-f29b-4187-8580-8055d7daa88f
- **Klassifizierung Destinationsebene:** Städte → 5b881072-d6f9-4a44-8641-480c3b409864

```json
{
  "filter": {
    "classifications": {
      "in": {
        "withSubtree": [
          "987d4bd4-f29b-4187-8580-8055d7daa88f",
          "5b881072-d6f9-4a44-8641-480c3b409864"
        ]
      }
    }
  },
  "include": [
    "dc:additionalInformation", // sämtliche Beschreibungsblöcke
    "dc:classification", // gesetzte Klassifikationen
    "identifier" // Datenursprung
  ]
}
```
