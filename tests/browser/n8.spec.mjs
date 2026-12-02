// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n8.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=43';

test('grouped bars by sex, then residence, as counts and shares', async ({ page }) => {
  await page.goto(example);
  const bars = page.locator('g.marks rect');
  await expect(bars).toHaveCount(6, { timeout: 30000 });
  await expect(page.locator('g.x-axis .tick text')).toHaveText(['Swedish', 'Other (residual category)', 'Finnish']);
  await expect(page.locator('.legend li')).toHaveText(['Male', 'Female']);
  await page.getByRole('button', { name: 'Residence, both sexes' }).click();
  await expect(page.locator('.legend li')).toHaveText(['Urban', 'Rural']);
  await expect(bars).toHaveCount(6);
  await page.getByRole('button', { name: 'Shares of group total' }).click();
  await expect(page.locator('g.y-axis .tick text').last()).toContainText('%');
  await expect(page.locator('text.source')).toContainText('UNSD');
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/un_population_by_language.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
