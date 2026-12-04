import { expect, test } from "@playwright/test";

/**
 * API smoke tests – verify each GET API route returns 200 with valid JSON.
 *
 * These tests require the direct BayernCloud API to be reachable.
 * Run with:
 *   npx playwright test test/api-smoke.spec.js
 * or against production:
 *   npx playwright test test/api-smoke.spec.js --config=playwright.production.config.js
 */

const GET_ROUTES = [
  "/api/databoxes.json",
  "/api/contentTypes.json",
  "/api/totalAndOpenData.json",
  "/api/contentTypesPie.json",
  "/api/loadBctConcepts.json",
  "/api/loadToplevelBctConcepts.json",
  "/api/landkreisMap.json",
];

for (const route of GET_ROUTES) {
  test(`GET ${route} returns 200 with JSON`, async ({ request }) => {
    const response = await request.get(route);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");

    const body = await response.json();
    expect(body).toBeDefined();
  });
}

// GET routes should include Cache-Control header
for (const route of GET_ROUTES) {
  test(`GET ${route} includes Cache-Control header`, async ({ request }) => {
    const response = await request.get(route);
    // Allow test to pass even if upstream fails — only check when 200
    if (response.status() === 200) {
      const cc = response.headers()["cache-control"];
      expect(cc).toBeDefined();
      expect(cc).toContain("max-age=");
    }
  });
}

// POST /api/content-score.json – requires body, verify it doesn't 404
test("POST /api/content-score.json responds (no 404)", async ({ request }) => {
  const response = await request.post("/api/content-score.json", {
    data: { endpointId: "test-endpoint" },
  });
  // Should not be 404 (route exists); 502 is acceptable if upstream is down
  expect(response.status()).not.toBe(404);
});

// POST /api/dq-content-score.json – requires body, verify it doesn't 404
test("POST /api/dq-content-score.json responds (no 404)", async ({
  request,
}) => {
  const response = await request.post("/api/dq-content-score.json", {
    data: { collection: "test-collection", filter: {} },
  });
  expect(response.status()).not.toBe(404);
});

// POST /api/contact.json – verify route exists (will fail validation without turnstile token)
test("POST /api/contact.json responds (no 404)", async ({ request }) => {
  const response = await request.post("/api/contact.json", {
    data: {
      name: "Test",
      email: "test@example.com",
      message: "smoke test",
      token: "invalid",
    },
  });
  expect(response.status()).not.toBe(404);
});
