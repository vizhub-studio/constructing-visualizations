import { test, expect } from '@playwright/test';
for (const id of [37,45]) {
  test(id + ' has a title and visualization without footer', async ({ page }) => {
    await page.goto('?hideSidebar=true&example=' + id);
    await expect(page.locator('main header')).toBeVisible();
    await expect(page.locator('main svg g.marks').first()).toBeAttached();
    await expect(page.locator('main footer')).toHaveCount(0);
  });
}
