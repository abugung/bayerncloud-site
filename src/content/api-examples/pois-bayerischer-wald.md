---
title: "POIs im Bayerischen Wald"
description: "Alle POIs in der Tourismusregion Bayerischer Wald mit hohem Content Score"
endpoint: "{BASE_URL}/endpoints/list_poi"
method: "POST"
order: 7
---

- **Gespeicherte Suche:** Open Data POIs -> list_poi
- **Tourismusregion:** Bayerischer Wald -> d708f82f-3e46-4316-ba9b-c8e7c5e578e6

```json
{
  "page": {
    "size": 10,
    "number": 1
  },
  "filter": {
    "attribute": {
      "internalContentScore": {
        "in": {
          "min": 70,
          "max": 100
        }
      }
    },
    "classifications": {
      "in": {
        "withSubtree": [
          "d708f82f-3e46-4316-ba9b-c8e7c5e578e6"
        ]
      }
    }
  },
  "fields": "dc:contentScore, image.thumbnailUrl, name",
  "include": "dc:contentScore, image",
  "sort": "-advanced_attribute_internal_content_score"
}
```

**Hinweis:** Der Filter kombiniert Klassifizierung (POI + Bayerischer Wald) mit einem Attribut-Filter auf den internen Content Score (min. 70). Die Ergebnisse werden absteigend nach Content Score sortiert.
