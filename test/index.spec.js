import { expect, test } from '@playwright/test';

test('meta is correct', async ({ page }) => {
  await page.goto('/');

  // RootLayout renders "<page title> | BayernCloud Tourismus"
  await expect(page).toHaveTitle(/BayernCloud Tourismus$/);
});
