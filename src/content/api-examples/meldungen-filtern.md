---
title: "Meldungen filtern"
description: "Bequem den Inahaltstyp Meldung nach Gültigkeitszeitraum filtern"
endpoint: "{BASE_URL}/endpoints/alle-meldungen"
method: "POST"
order: 1
---

- **Gespeicherte Suche:** Alle Meldungen -> 10f4e364-85d4-4930-910d-0ffb2c0c7141

```json
{
	"filter": {
		"attribute": {
			"validitySchedule": {
				"in": {
					"max": "2026-02-20"
				}
			}
		}
	},
	"page": {
		"size": 25
	},
	"sort": "-dct:created",
	"include": "validitySchedule,dc:classification"
}
```