import type { APIRoute } from "astro";

const API_BASE_URL = "https://data.bayerncloud.digital/api/v4";

export const ALL: APIRoute = async ({ params, request }) => {
  const token = import.meta.env.BCT_API_TOKEN;
  if (!token) {
    console.error("BCT API proxy error: BCT_API_TOKEN is not configured");
    return Response.json({ error: "BCT API token is not configured" }, { status: 500 });
  }

  const path = params.path;
  if (!path || (!path.startsWith("endpoints/") && !path.startsWith("concept_schemes/"))) {
    return Response.json({ error: "Unsupported API path" }, { status: 404 });
  }

  const upstreamUrl = `${API_BASE_URL}/${path}${new URL(request.url).search}`;
  const headers = new Headers(request.headers);
  headers.set("Authorization", `Bearer ${token}`);
  headers.delete("host");

  const response = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer(),
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
};
