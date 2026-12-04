import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";
import { epUrl } from "@/lib/utils";

export const POST: APIRoute = async ({ request }) => {
  const params = await request.json();
  const { min, max, collection } = params;
  const whitelist = params.whitelist || params.whiteList;

  const totalUrl = epUrl(collection, false);

  const body = {
    filter: {
      classifications: {},
      attribute: {
        internalContentScore: {
          in: {
            min: min,
            max: max,
          },
        },
      },
    }
  };

  if (whitelist) {
    body.filter.classifications = {
      in: {
        withSubtree: [whitelist],
      },
    };
  }

  const res = await apiFetch(totalUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...body,
      fields: "@id",
      page: { size: 1 },
    }),
  });

  if (!res.ok) {
    console.error(`dq-content-score API error: upstream returned ${res.status}`);
    return Response.json({ data: 0, error: "Upstream request failed" }, { status: 502 });
  }

  const result = await res.json();
  return Response.json({ data: result?.meta?.total || 0 });
};