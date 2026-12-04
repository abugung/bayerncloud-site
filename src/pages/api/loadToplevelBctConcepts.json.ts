import type { APIRoute } from "astro";
import { apiFetch } from "@/lib/bct-api.server";

export const GET: APIRoute = async () => {
  const apiUrl = "https://data.bayerncloud.digital/api/v4/concept_schemes/46b5ba65-a569-42ae-9b31-6e57f011e344/concepts";

  const res = await apiFetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      filter: {
        attribute: {
          "skos:broader": {
            in: ["null"],
          },
        },
      },
      page: {
        size: 1000,
      },
    }),
  });

  if (!res.ok) {
    console.error(`loadToplevelBctConcepts API error: upstream returned ${res.status}`);
    return new Response(JSON.stringify({ error: "Failed to load toplevel concepts" }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = await res.json();

  return new Response(JSON.stringify(data["@graph"]), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
    },
  });
};