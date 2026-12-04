import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

const allowedContentTypes = ["Bild", "POI", "Veranstaltung", "Tour", "Unterkunft", "Gastronomischer Betrieb", "Skigebiet"];

export const GET: APIRoute = async () => {
  const endpointId = "widget-data-inhaltstypen-3";
  const opendataEndpointId = "widget-endpunkt-open-data-2";
  const facetId = "352dd6c0-f481-402d-a494-8d30929d0c94";

  const jsonBody: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: "skos:prefLabel,dc:thingCountWithSubtree",
      page: {
        size: 10000,
      },
    }),
  };

  try {
    const [response1, response2] = await Promise.all([
      apiFetch(epUrl(endpointId, facetId), jsonBody),
      apiFetch(epUrl(opendataEndpointId, facetId), jsonBody),
    ]);

    if (!response1.ok) {
      throw new Error(`Total data endpoint returned ${response1.status}`);
    }
    if (!response2.ok) {
      throw new Error(`Open data endpoint returned ${response2.status}`);
    }

    const [data1, data2] = await Promise.all([response1.json(), response2.json()]);

    let graphs = [data1["@graph"], data2["@graph"]];

    graphs[0] = graphs[0].filter((item) => {
      return allowedContentTypes.includes(item["skos:prefLabel"]) && item["dc:thingCountWithoutSubtree"] > 0;
    });
    graphs[1] = graphs[1].filter((item) => {
      return allowedContentTypes.includes(item["skos:prefLabel"]) && item["dc:thingCountWithoutSubtree"] > 0;
    });

    let mergedData = graphs[0].map((item) => {
      return {
        name: item["skos:prefLabel"],
        Gesamtdaten: Math.min(item["dc:thingCountWithoutSubtree"], 65000),
        GesamtdatenReal: item["dc:thingCountWithoutSubtree"],
        OpenData: Math.min(
          graphs[1].find((openDataItem) => openDataItem["skos:prefLabel"] === item["skos:prefLabel"])?.[
          "dc:thingCountWithoutSubtree"
          ] || 0,
          65000,
        ),
        OpenDataReal:
          graphs[1].find((openDataItem) => openDataItem["skos:prefLabel"] === item["skos:prefLabel"])?.[
          "dc:thingCountWithoutSubtree"
          ] || 0,
      };
    });

    mergedData.sort((a, b) => b.Gesamtdaten - a.Gesamtdaten);
    mergedData = mergedData.filter((item) => allowedContentTypes.includes(item.name));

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
    console.error("totalAndOpenData API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch chart data" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
