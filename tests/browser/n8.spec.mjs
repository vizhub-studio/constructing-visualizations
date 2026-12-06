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
  await page.getByRole('combobox', { name: 'Group by' }).selectOption('residence');
  await expect(page.locator('.legend li')).toHaveText(['Urban', 'Rural']);
  await expect(bars).toHaveCount(6);
  await page.getByRole('combobox', { name: 'Measure' }).selectOption('share');
  await expect(page.locator('g.y-axis .tick text').last()).toContainText('%');
  await expect(page.locator('text.source')).toHaveCount(0);
  await expect(page.locator('svg desc')).toContainText('UNSD');
  await expect(page.locator('text.x-axis-label')).toHaveText('Language');
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/un_population_by_language.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
