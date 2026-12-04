---
title: "Tourismusgebiete in Franken"
description: "Alle Tourismusgebiete in der Urlaubsregion Franken"
endpoint: "{BASE_URL}/endpoints/alle-open-data-datensaetze"
method: "POST"
order: 1
---

- **Urlaubsregion:** Franken → 1505a066-836d-4584-8edb-42cde8a330a9
- **Destinationsebene:** Tourismusgebiete → 4ade03d2-e030-4215-977e-4eac07bd90da

```json
{
  "filter": {
    "classifications": {
      "in": {
        "withSubtree": [
          "1505a066-836d-4584-8edb-42cde8a330a9",
          "4ade03d2-e030-4215-977e-4eac07bd90da"
        ]
      }
    }
  },
  "include": [
    "dc:additionalInformation",
    "dc:classification",
    "location"
  ]
}
```

**Hinweis** hier handelt es sich um eine UND Bedingung, da der Array (withSubtree) einzelne ID Strings beinhaltet.
