import { expect, test } from '@playwright/test';

// Public origin the links must point to. Production: https://bayerncloud.digital
// (the default). For a local check, run the build with VITE_APP_BASE_URL and
// SITE_ORIGIN set to the same local URL.
const SITE_ORIGIN = (process.env.SITE_ORIGIN || 'https://bayerncloud.digital').replace(/\/$/, '');

// Read the real dimensions from the bytes: a file's extension says nothing
// (the old og image was a JPEG named .png), and the size guard below only
// makes sense with the actual pixel dimensions.
function imageSize(bytes) {
  const isPng = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (isPng) return { type: 'png', width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };

  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isJpeg) return null;

  // Walk the JPEG segments until a start-of-frame marker carries the size.
  for (let i = 2; i + 9 < bytes.length; ) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (marker === 0xda) break; // start of scan: no frame header before it
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isStartOfFrame) {
      return { type: 'jpeg', height: bytes.readUInt16BE(i + 5), width: bytes.readUInt16BE(i + 7) };
    }
    i += 2 + bytes.readUInt16BE(i + 2);
  }
  return null;
}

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

    const bytes = await res.body();
    const size = imageSize(bytes);
    expect(size, `${url} is a real PNG or JPEG`).not.toBeNull();

    // Guard against a huge file and against a picture too small for link previews.
    if (url === ogImage) {
      expect(bytes.length, `${url} size`).toBeLessThan(500 * 1024);
      expect(size.width, `${url} width`).toBeGreaterThanOrEqual(1200);
      expect(size.height, `${url} height`).toBeGreaterThanOrEqual(600);
    }
  }
});
