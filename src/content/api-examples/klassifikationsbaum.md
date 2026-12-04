---
title: "Klassifikationsbaum laden"
description: "Alle Konzepte eines Klassifikationsbaums abrufen"
endpoint: "{BASE_API_URL}/concept_schemes/ac6e1b48-3e4a-4077-b767-7d96975fc9e1/concepts"
method: "POST"
order: 4
---

- **Klassifizierungsbaum:** Tourismusgebiete -> ac6e1b48-3e4a-4077-b767-7d96975fc9e1

```json
{
  "fields": "@id, skos:prefLabel",
  "page": {
    "size": 999,
    "number": 1
  }
}
```

**Hinweis:** Dieser Endpoint ist ein Concept Scheme Endpoint (`/concept_schemes/`) statt eines Data Endpoints (`/endpoints/`).
