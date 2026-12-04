---
title: "Top-Level-Klassifikationen abrufen"
description: "Nur die obersten Konzepte eines Klassifikationsbaums abfragen (ohne Unterkategorien)"
endpoint: "{BASE_API_URL}/concept_schemes/c7140360-2b1b-4490-826b-57964f5d9f87/concepts"
method: "POST"
order: 9
---

- **Klassifizierungsbaum:** Verwaltungsgebiete -> c7140360-2b1b-4490-826b-57964f5d9f87

```json
{
  "filter": {
    "attribute": {
      "skos:broader": {
        "in": [
          "null"
        ]
      }
    }
  },
  "page": {
    "size": 9999
  }
}
```

**Hinweis:** Durch den Filter `skos:broader: { "in": ["null"] }` werden nur Konzepte ohne übergeordnetes Konzept zurückgegeben – also ausschließlich die Top-Level-Klassifikationen. Dieser Endpoint ist ein Concept Scheme Endpoint (`/concept_schemes/`) statt eines Data Endpoints (`/endpoints/`).
