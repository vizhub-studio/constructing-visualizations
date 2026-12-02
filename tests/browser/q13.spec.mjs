// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q13.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

test('keyboard month selection changes the report count and clears', async ({ page }) => {
  await page.route('**/noaa_storm_events_2024.csv', route => route.fulfill({
    contentType: 'text/csv', body: 'begin_date,state,event_type\n2024-01-02,ALABAMA,Wind\n2024-02-03,ALABAMA,Hail\n2024-02-04,ALABAMA,Hail',
  }));
  await page.goto(example(40));
  const header = page.locator('header');
  await expect(header).toContainText('3 / 3');
  const january = page.getByRole('button',{name:'Month 1, 1 reports',exact:true});
  await january.focus();
  await january.press('Enter');
  await expect(january).toHaveAttribute('aria-pressed','true');
  await expect(header).toContainText('1 / 3');
  const county = page.locator('svg path').filter({hasText:'ALABAMA: 1 reports'}).first();
  await expect(county).toHaveCount(1);
  await january.press('Space');
  await expect(header).toContainText('3 / 3');
  await expect(january).toHaveAttribute('aria-pressed','false');
});
