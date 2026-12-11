import { test, expect } from '@playwright/test';
for (const [id, width, height, count] of [
  [21, 800, 600, 4], [22, 640, 340, 1],
  [23, 800, 600, 4], [24, 800, 930, 4],
]) {
  test(id + ' shows all histograms at publication size', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('?hideSidebar=true&example=' + id);
    const plots = page.locator('svg[role="img"], svg[role="group"]');
    await expect(plots).toHaveCount(count);
    await expect(plots.first().locator('rect').first()).toBeAttached();
    await expect.poll(async () => plots.evaluateAll(nodes => nodes.every(n => {
      const b = n.getBoundingClientRect();
      return b.height > 100 && b.bottom <= innerHeight + 1;
    }))).toBe(true);
    if (id === 24) {
      await expect(page.getByRole('columnheader', { name: 'Body mass (g)' })).toBeVisible();
      await expect(page.locator('tbody tr').first()).toBeVisible();
    }
  });
}
