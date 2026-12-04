import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

export const GET: APIRoute = async () => {
  const endpointId = "widget-alles";
  const openDataEndpointId = "widget-opendata";

  const jsonBody: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      page: {
        size: 1,
      },
      fields: "@id, name",
    }),
  };

  const totalUrl = epUrl(endpointId, false);
  const openDataUrl = epUrl(openDataEndpointId, false);

  try {
    const [totalResponse, openDataResponse] = await Promise.all([
      apiFetch(totalUrl, jsonBody),
      apiFetch(openDataUrl, jsonBody),
    ]);

    if (!totalResponse.ok) {
      throw new Error(`Total endpoint returned ${totalResponse.status}`);
    }
    if (!openDataResponse.ok) {
      throw new Error(`OpenData endpoint returned ${openDataResponse.status}`);
    }

    const [totalData, openDataData] = await Promise.all([
      totalResponse.json(),
      openDataResponse.json(),
    ]);

    return new Response(
      JSON.stringify({
        total: totalData["meta"]["total"],
        open: openDataData["meta"]["total"],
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
    console.error("databoxes API error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch data" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
