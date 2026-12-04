import json
import urllib.request

# Hardcoded IDs from classification tree 32816428-4847-4b37-b534-9553c2ccaf6c
# All except Parkplatz (d233c8f8-d8ec-4c40-99b5-f7193e1a19d3), das bewusst nicht
# enthalten ist. Stand der Liste: 4. Dez. 2026.
# Hinweis: "Barrierefrei" (49f12ae3-...) ist hier ein Konzept des Klassifizierungsbaums.
# Das Merkmal "barrierefrei" im Schema BayernCloud Merkmale hat eine andere ID
# (71c64a47-f969-497c-825b-b3408cb47891). Ob beide dasselbe Konzept meinen, ist offen.
# Die Liste wird nur kommentiert, nicht geändert; Zählung: scripts/count_classification_ids.py
ids = [
    "f879f996-89e5-471c-b053-08104146a1b3",  # Natur und Outdoor
    "4d08f549-ee88-4e5f-856d-050238289db8",  # Gewässer
    "c07f56cf-d532-4fdc-8400-b0f610621e38",  # Gipfel und Berge
    "73d50ebe-37df-4488-9bcd-19fcd69686d1",  # Klammen Schluchten und Höhlen
    "efee0704-9c6d-4411-9734-e28f6dd5b67d",  # Gärten und Parks
    "49f8df2a-5443-4b2f-9e93-88c59d36feca",  # Wasserfälle
    "1e8f43ef-c6c5-4d6a-b756-a1bd4020a5e3",  # Bergbahnen
    "751a6c25-c4d0-40e8-a294-ba13ce0eb422",  # Naturerlebnispfade
    "f1ff6c95-bdec-401e-bb52-2f4cda32eadc",  # Wander- und Radtouren
    "e1226f86-81b7-44f3-aeb0-2e57b8713b4a",  # Kultur und Sehenswertes
    "70c66ac9-f2b7-4e26-9302-ea7ff7202acc",  # Wellness und Gesundheit
    "d70a76a6-c818-4a48-a627-a38e575aa948",  # Geschichte und Tradition
    "287d4167-4e73-40c3-84e9-eb3bb6cd50ba",  # Essen und Trinken
    "a224a65d-29d5-4186-aec9-d51ae13d2a13",  # Urlaub mit Kindern
    "49f12ae3-6d5a-4550-a00d-b938547df146",  # Barrierefrei
    "c1b61085-7584-4bc9-9f4c-2559716be19b",  # Schloss
    "92cad562-2c64-4638-9b27-70cbe77efb7f",  # Wasser
    "8d29731a-7ac5-46d1-9fa6-208de7cda13d",  # Skigebiet
    "bf3aa1b2-47ce-48e7-9e89-bb5c6e10051e",  # Kunst und Galerie
    "3e2d3b26-6be7-48db-b155-ad3835aaee8d",  # Klettern
    "50279399-9d98-4d05-a33a-062149cb2f14",  # Baden
    "20e82c79-394e-4270-965b-6ad2f1038d02",  # Rodeln
    "43601d4c-b400-409b-994e-2bab2651cfcb",  # Einkaufen
    "0e4c78eb-6bd7-408d-816d-edeabc916214",  # Kloster und Kirchen
    "fcc97e1c-ead3-42fd-99be-1ebb282f4c1f",  # Unterkunft
    "c9fdadf9-193c-4f8f-9985-912911a87cc1",  # Freizeit und Fun
    "e5b531db-bafc-4de5-8738-04c4a5889685",  # Römer in Bayern
    "d68afdaf-a8f3-4cd6-938e-bd3b439cdbac",  # Sport und Action
    "a1f20f7a-f7bf-4b4a-adc2-a42106490e40",  # Infrastruktur
    "1edc48c2-e9dc-4acf-8437-6574683cd80e",  # Einkaufen und Dienstleistungen
    "8fbde844-d06b-4e97-81ae-97dd34b6db05",  # WC
    "7867b770-e789-4df6-80e5-a36cbe608283",  # Unterkünfte
    "6d157b57-2815-4f87-9063-34be78ac49b8",  # Parkplätze
    "ffc08484-a14c-48f8-841c-9b9dc66a3e1a",  # ÖPNV
    "ed8b850c-02c1-4df7-ab28-7e26f9c637c7",  # Bahnhof
]

print(f"Using {len(ids)} concept IDs (all except Parkplatz)")

body = {
    "page": {"size": 10, "number": 1},
    "fields": "name",
    "filter": {"classifications": {"notIn": {"withSubtree": ids}}},
}

print("\nRequest body:")
print(json.dumps(body, indent=2))
print()

req2 = urllib.request.Request(
    "http://localhost:4000/endpoints/inhaltssammlung-karte-endecke_bayern_app",
    data=json.dumps(body).encode(),
    headers={"Content-Type": "application/json"},
    method="POST",
)
try:
    with urllib.request.urlopen(req2) as resp:
        result = json.loads(resp.read())
    print("Response:")
    print(json.dumps(result, indent=2, ensure_ascii=False))
except urllib.error.HTTPError as e:
    print(f"HTTP Error {e.code}: {e.reason}")
    print(e.read().decode())
