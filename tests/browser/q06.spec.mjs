// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q06.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('pointer and keyboard isolate a series without rescaling', async ({ page }) => {
  await page.goto(example(31));
  const lines = page.locator('svg path[stroke-width="2"]');
  await expect(lines).toHaveCount(2);
  const geometry = await lines.first().getAttribute('d');
  const items = page.getByRole('list', { name: 'Rate series' }).getByRole('listitem');
  await items.first().hover();
  await expect(lines.nth(1)).toHaveAttribute('opacity', '0.16');
  await page.mouse.move(0, 0);
  await expect(lines.nth(1)).toHaveAttribute('opacity', '1');
  await items.nth(1).focus();
  await expect(lines.first()).toHaveAttribute('opacity', '0.16');
  await expect(lines.first()).toHaveAttribute('d', geometry);
  await items.nth(1).blur();
  await expect(lines.first()).toHaveAttribute('opacity', '1');
});
