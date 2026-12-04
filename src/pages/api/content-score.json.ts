import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

export const POST: APIRoute = async ({ request }) => {
  const endpointId = "widget-data-inhaltstypen-ampel";
  const totalUrl = epUrl(endpointId, false);

  const params = await request.json();
  const { min, max } = params;

  const response = await apiFetch(totalUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      filter: {
        attribute: {
          internalContentScore: {
            in: {
              min,
              max,
            },
          },
        },
      },
      fields: "@id",
    }),
  });

  if (!response.ok) {
    console.error(`content-score API error: upstream returned ${response.status}`);
    return Response.json({ data: 0, error: "Upstream request failed" }, { status: 502 });
  }

  const result = await response.json();
  return Response.json({ data: result?.meta?.total || 0 });
};
