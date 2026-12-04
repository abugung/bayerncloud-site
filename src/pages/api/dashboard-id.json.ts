import type { APIRoute } from "astro";

const BOARD_API_URL = import.meta.env.BOARD_API_URL || "https://intern.tourismuswissen.bayern";

export const GET: APIRoute = async ({ url }) => {
  const shortId = url.searchParams.get("shortId");

  if (!shortId) {
    return Response.json(
      { success: false, error: "shortId parameter is required" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `${BOARD_API_URL}/api/monitoring/collections/${encodeURIComponent(shortId)}`
    );

    if (!response.ok) {
      const error = response.status === 404
        ? "Dashboard-ID not found"
        : `Board API returned ${response.status}`;

      return Response.json(
        { success: false, error },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("Dashboard-ID lookup error:", error);
    return Response.json(
      { success: false, error: "Could not reach board API" },
      { status: 502 }
    );
  }
};
