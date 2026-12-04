import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

export const ctMappings: Record<string, string> = {
  "Unterkunft": "Unterkünfte",
  "Gastronomischer Betrieb": "Gastronomien",
  "POI": "POIs",
  "Veranstaltung": "Veranstaltungen",
  "Tour": "Touren",
  "TouristDestination": "Dest.portraits",
  "Parkauslastung": "Parkauslastungen",
  "Ladestation": "Ladestationen",
  "Personenzähler": "Personenzähler",
  "Wegpunkt": "Wegpunkte",
  "Auslastung": "Auslastungen",
  "Schneehöhenmesspunkt": "Schneehöhenmesspunkte",
  "Skigebiet": "Skigebiete",
  "Piste": "Pisten",
  "Lift": "Lifte",
  "Bild": "Bilder",
  "Video": "Videos",
  "Audio": "Audios",
  "Organisation": "Organisationen",
};

export const GET: APIRoute = async () => {
  const endpointId = "dw-eingeschraenkte-inhaltstypen-3-ohne-produkt-organisation-artikel";
  const opendataLicenseId = "5ccc11a8-75cc-4fd5-ba03-1b6d638ce998";
  const facetId = "352dd6c0-f481-402d-a494-8d30929d0c94";

  const jsonBody: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: "skos:prefLabel,dc:thingCountWithSubtree,dc:thingCountWithoutSubtree",
      page: {
        size: 10000,
      },
    }),
  };

  const jsonBodyOpenData: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: "skos:prefLabel,dc:thingCountWithSubtree,dc:thingCountWithoutSubtree",
      page: {
        size: 10000,
      },
      filters: {
        classifications: {
          in: {
            withSubtree: [opendataLicenseId],
          },
        },
      },
    }),
  };

  try {
    const [response1, response2] = await Promise.all([
      apiFetch(epUrl(endpointId, facetId), jsonBody),
      apiFetch(epUrl(endpointId, facetId), jsonBodyOpenData),
    ]);

    if (!response1.ok) {
      throw new Error(`Content types endpoint returned ${response1.status}`);
    }
    if (!response2.ok) {
      throw new Error(`Content types open data endpoint returned ${response2.status}`);
    }

    const [data1, data2] = await Promise.all([response1.json(), response2.json()]);

    let graphs = [data1["@graph"], data2["@graph"]];

    graphs[0] = graphs[0].filter((item) => {
      return Object.keys(ctMappings).includes(item["skos:prefLabel"]) && item["dc:thingCountWithoutSubtree"] > 0;
    });
    graphs[1] = graphs[1].filter((item) => {
      return Object.keys(ctMappings).includes(item["skos:prefLabel"]) && item["dc:thingCountWithoutSubtree"] > 0;
    });

    let mergedData = graphs[0].map((item) => {
      return {
        ...item,
        touristOpenData:
          graphs[1].find((openDataItem) => openDataItem["skos:prefLabel"] === item["skos:prefLabel"])?.[
          "dc:thingCountWithoutSubtree"
          ] || 0,
      };
    });

    mergedData.sort((a, b) => b["dc:thingCountWithoutSubtree"] - a["dc:thingCountWithoutSubtree"]);

    return new Response(
      JSON.stringify(mergedData),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=300",
        },
      }
    );
  } catch (error) {
    console.error("contentTypes API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch content types" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
