// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n4.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=39';

test('draws 335 models with snapshot and exclusion notes', async ({ page }) => {
  await page.goto(example);
  await expect(page.locator('.count')).toHaveText('335 / 335 models match');
  await expect(page.locator('svg path[d]').filter({ hasNot: page.locator('xpath=ancestor::g[contains(@class,"ticks")]') })).not.toHaveCount(0);
  await expect(page.locator('.snapshot')).toContainText('2026-06-26');
  await expect(page.locator('.snapshot')).toContainText('26 free models');
  await expect(page.locator('.snapshot')).toContainText('4 negative-price records excluded');
  await expect(page.locator('g.axis')).toHaveCount(3);
});

test('brushing an axis filters, survives resize, and clears', async ({ page }) => {
  await page.goto(example);
  const count = page.locator('.count');
  await expect(count).toHaveText('335 / 335 models match');
  const overlay = page.locator('g.axis').first().locator('rect.overlay');
  const box = await overlay.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.1);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.5, { steps: 5 });
  await page.mouse.up();
  await expect(count).not.toHaveText('335 / 335 models match');
  const filtered = await count.textContent();
  await page.setViewportSize({ width: 700, height: 600 });
  await expect(count).toHaveText(filtered);
  await expect(page.locator('rect.selection').first()).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(count).toHaveText('335 / 335 models match');
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/openrouter_models.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});
