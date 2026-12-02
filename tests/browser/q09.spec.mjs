// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q09.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('matched and unmatched FIPS use the legend colors', async ({ page }) => {
  await page.route('**/acs_5yr_county.csv', route => route.fulfill({
    contentType: 'text/csv', body: 'GEOID,median_household_income\n01001,75000',
  }));
  await page.goto(example(34));
  const counties = page.locator('svg path');
  await expect(counties).toHaveCount(3221);
  const matched = counties.filter({ hasText: '01001: $75,000' });
  await expect(matched).toHaveCount(1);
  await expect(matched).not.toHaveAttribute('fill','#ccc');
  await expect(counties.filter({ hasText: 'No income data' }).first()).toHaveAttribute('fill','#ccc');
  await expect(page.getByRole('list', { name: /income legend/ })).toContainText('No income data');
});
