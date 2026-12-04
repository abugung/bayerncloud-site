import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";
import { districts } from "@/data/districts";

export const GET: APIRoute = async () => {
  const endpointId = "widget-alles";
  const endpointIdOpenData = "widget-opendata";
  const facetId = "c7140360-2b1b-4490-826b-57964f5d9f87";

  const jsonBody: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: "skos:prefLabel,dc:thingCountWithSubtree",
      page: {
        size: 3900,
        number: 1,
      },
    }),
  };

  const totalUrl = epUrl(endpointId, facetId);
  const openDataUrl = epUrl(endpointIdOpenData, facetId);

  try {
    const [totalResponse, openDataResponse] = await Promise.all([
      apiFetch(totalUrl, jsonBody),
      apiFetch(openDataUrl, jsonBody),
    ]);

    if (!totalResponse.ok) {
      throw new Error(`LandkreisMap total endpoint returned ${totalResponse.status}`);
    }
    if (!openDataResponse.ok) {
      throw new Error(`LandkreisMap opendata endpoint returned ${openDataResponse.status}`);
    }

    const [totalData, openDataData] = await Promise.all([
      totalResponse.json(),
      openDataResponse.json(),
    ]);

    const graphs = [totalData["@graph"], openDataData["@graph"]];

    const mergedData = graphs[0]
      .filter((item: Record<string, unknown>) => item !== undefined && districts.includes(item["skos:prefLabel"] as string))
      .map((item: Record<string, unknown>) => {
        const openDataItem = graphs[1].find((g: Record<string, unknown>) => g["@id"] === item["@id"]);

        let totalCount = openDataItem ? (openDataItem["dc:thingCountWithSubtree"] as number) : 0;

        if (openDataItem && openDataItem["skos:ancestors"]) {
          const ancestorIds = Array.isArray(openDataItem["skos:ancestors"])
            ? openDataItem["skos:ancestors"]
            : [openDataItem["skos:ancestors"]];

          const ancestorCounts = ancestorIds.map((ancestorId: string) => {
            const ancestor = graphs[1].find((g: Record<string, unknown>) => g["@id"] === ancestorId);
            return ancestor ? (ancestor["dc:thingCountWithSubtree"] as number) : 0;
          });

          totalCount += ancestorCounts.reduce((sum: number, count: number) => sum + count, 0);
        }

        return {
          ...item,
          "dc:thingCountWithSubtree": (item["dc:thingCountWithSubtree"] as number).toLocaleString("de-DE"),
          touristOpenData: totalCount.toLocaleString("de-DE"),
        };
      });

    return new Response(JSON.stringify(mergedData), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (error) {
    console.error("landkreisMap API error:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch district data" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
