import { test, expect } from '@playwright/test';
test('population circle packing renders matched leaves and credit', async ({ page }) => {
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=45');
  await expect(page.locator('.marks circle').first()).toBeVisible();
  expect(await page.locator('.marks circle').count()).toBeGreaterThan(215);
  await expect(page.locator('header')).toContainText('Population of matched countries and areas, 2023');
  await expect(page.locator('footer')).toContainText('World Bank WDI');
  await expect(page.locator('.missing')).toContainText('34 M49 countries');
});
