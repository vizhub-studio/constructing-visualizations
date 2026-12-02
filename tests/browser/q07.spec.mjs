// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q07.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('stream offset changes band geometry and retains the categories', async ({ page }) => {
  await page.goto(example(32));
  const bands = page.locator('svg g path').filter({ has: page.locator('title') });
  await expect(bands).toHaveCount(18);
  const original = await bands.first().getAttribute('d');
  await page.getByRole('checkbox').check();
  await expect(bands.first()).not.toHaveAttribute('d', original);
  await page.getByRole('checkbox').uncheck();
  await expect(bands.first()).toHaveAttribute('d', original);
});
test('an incomplete day fails explicitly', async ({ page }) => {
  await page.route('**/atus_streamgraph.csv', route => route.fulfill({
    contentType: 'text/csv', body: 'minute_of_day,tier_code,tier_label,share\n0,01,Sleep,1',
  }));
  await page.goto(example(32));
  await expect(page.getByRole('alert')).toContainText('Incomplete activity shares');
});
