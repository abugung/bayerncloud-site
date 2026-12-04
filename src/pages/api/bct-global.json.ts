import type { APIRoute } from "astro";

const BOARD_API_URL = import.meta.env.BOARD_API_URL || "https://intern.tourismuswissen.bayern";

export const GET: APIRoute = async () => {
  try {
    const response = await fetch(`${BOARD_API_URL}/api/monitoring/bct-global`);

    if (!response.ok) {
      return Response.json(
        { success: false, error: `Board API returned ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("BCT global proxy error:", error);
    return Response.json(
      { success: false, error: "Could not reach board API" },
      { status: 502 }
    );
  }
};
