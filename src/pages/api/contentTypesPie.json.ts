import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

export const GET: APIRoute = async () => {
  const endpointId = "widget-data-haupt-inhaltstypen-ohne-open-data-bild-oder-ohne-bild";
  const endpointIdOpenData = "widget-data-haupt-inhaltstypen-mit-nur-open-data-bilder";

  const jsonBody: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: "@id",
      page: {
        size: 1,
      },
    }),
  };

  const totalUrl = epUrl(endpointId, false);
  const openDataUrl = epUrl(endpointIdOpenData, false);

  try {
    const [response1, response2] = await Promise.all([
      apiFetch(totalUrl, jsonBody),
      apiFetch(openDataUrl, jsonBody),
    ]);

    if (!response1.ok) {
      throw new Error(`Pie total endpoint returned ${response1.status}`);
    }
    if (!response2.ok) {
      throw new Error(`Pie opendata endpoint returned ${response2.status}`);
    }

    const [data1, data2] = await Promise.all([response1.json(), response2.json()]);

    return new Response(
      JSON.stringify({
        total: data1.meta.total,
        opendata: data2.meta.total,
        labels: data1["@graph"].map((item) => item["skos:prefLabel"]),
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=300",
        },
      }
    );
  } catch (error) {
    console.error("contentTypesPie API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch pie chart data" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
