// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q05.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('unemployment gaps break the single black line', async ({ page }) => {
  await page.route('**/fred_macro.csv', route => route.fulfill({
    contentType: 'text/csv', body: 'date,unemployment_rate\n2024-01-01,4\n2024-02-01,5\n2024-03-01,\n2024-04-01,6\n2024-05-01,4',
  }));
  await page.goto(example(30));
  const line = page.locator('path[stroke="black"]');
  await expect(line).toHaveCount(1);
  expect((await line.getAttribute('d')).match(/M/g)).toHaveLength(2);
  await expect(page.getByText('Unemployment Rate (%)', { exact: true })).toBeVisible();
});
