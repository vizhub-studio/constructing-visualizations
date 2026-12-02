import { test, expect } from '@playwright/test';
for (const id of [22, 23, 24]) {
  test('grayscale histogram ' + id, async ({ page }) => {
    await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id);
    await expect(page.locator('.baseline-bins rect').first()).toHaveAttribute('fill', '#d0d0d0');
    await expect(page.locator('.selected-bins rect').first()).toHaveAttribute('fill', '#000');
  });
}
