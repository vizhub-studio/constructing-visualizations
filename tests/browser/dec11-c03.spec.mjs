import { test, expect } from '@playwright/test';
test('053 is directly labeled without legend buttons', async ({ page }) => {
  await page.goto('?hideSidebar=true&example=53');
  const svg = page.getByRole('img', {name: /recorded music revenue/});
  await expect(svg.locator('path[fill]').first()).toBeVisible();
  await expect(svg.locator('text[visibility!="hidden"]').first()).toBeVisible();
  await expect(page.locator('main button')).toHaveCount(0);
});
