import { expect, test } from '@playwright/test';

// #36: the header shows the approved landscape logo (mark left, wordmark right)
// as the original SVG, at 40 px height, instead of the square mark plus two
// lines of text (which made the header about 20 px taller).
const LOGO_PATH = '/bayern-cloud-logo/bayern-cloud-logo_light-b0999ce9.svg';

test('header uses the landscape SVG logo at 40 px height', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const logo = page.locator('img.logo-header').first();
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', LOGO_PATH);
  await expect(logo).toHaveAttribute('alt', 'BayernCloud Tourismus');

  // The file really loaded (an <img> pointing to a 404 has naturalWidth 0).
  const natural = await logo.evaluate((img) => ({ w: img.naturalWidth, h: img.naturalHeight }));
  expect(natural.w).toBeGreaterThan(0);
  expect(natural.w / natural.h).toBeGreaterThan(3.4);
  expect(natural.w / natural.h).toBeLessThan(3.6);

  const box = await logo.boundingBox();
  expect(Math.round(box.height)).toBe(40);
  expect(Math.round(box.width)).toBeGreaterThanOrEqual(139);
  expect(Math.round(box.width)).toBeLessThanOrEqual(143);

  // The old two-line text block next to the mark is gone.
  await expect(page.locator('.logo-text-wrap')).toHaveCount(0);
});

test('logo SVG is served as an image', async ({ request }) => {
  const res = await request.get(LOGO_PATH);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/svg+xml');
  const body = await res.text();
  expect(body).toContain('viewBox');
  // Only the approved palette colours of the original file, none of the
  // rejected screenshot values (#6ab4e8, #122448).
  expect(body.toLowerCase()).not.toContain('#6ab4e8');
  expect(body.toLowerCase()).not.toContain('#122448');
});
