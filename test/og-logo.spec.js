import { expect, test } from '@playwright/test';

// Public origin the links must point to. Production: https://bayerncloud.digital
// (the default). For a local check, run the build with VITE_APP_BASE_URL and
// SITE_ORIGIN set to the same local URL.
const SITE_ORIGIN = (process.env.SITE_ORIGIN || 'https://bayerncloud.digital').replace(/\/$/, '');

test('og:image and JSON-LD logo are absolute on the public origin and resolve to an image', async ({ page, request }) => {
  await page.goto('/');

  const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(ogImage, 'og:image is set').toBeTruthy();
  expect(ogImage.startsWith(`${SITE_ORIGIN}/`), `og:image is ${ogImage}`).toBe(true);

  const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  const organisation = jsonLd.map((t) => JSON.parse(t)).find((d) => d['@type'] === 'LocalBusiness');
  expect(organisation, 'LocalBusiness JSON-LD present').toBeTruthy();
  expect(organisation.logo.startsWith(`${SITE_ORIGIN}/`), `logo is ${organisation.logo}`).toBe(true);

  for (const url of [ogImage, organisation.logo]) {
    const res = await request.get(url);
    expect(res.status(), `${url} status`).toBe(200);
    // Check the real bytes, not only the header: the old og image was a JPEG named .png.
    const bytes = await res.body();
    const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    expect(isPng || isJpeg, `${url} is a real PNG or JPEG`).toBe(true);

    // Guard against a huge file and against a picture too small for link previews.
    if (url === ogImage) {
      expect(bytes.length, `${url} size`).toBeLessThan(500 * 1024);
    }
    if (isPng && url === ogImage) {
      expect(bytes.readUInt32BE(16), `${url} width`).toBeGreaterThanOrEqual(1200);
      expect(bytes.readUInt32BE(20), `${url} height`).toBeGreaterThanOrEqual(600);
    }
  }
});
