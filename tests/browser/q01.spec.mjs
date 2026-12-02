// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/q01.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;

for (const id of [22, 23, 24]) {
  test('filter and clear example ' + id, async ({ page }) => {
    await page.goto(example(id));
    const count = page.getByText(/^\d+ of \d+ matching records$/);
    await expect(count).toBeVisible();
    const initial = await count.textContent();
    const overlays = page.locator('rect.overlay');
    const brush = async index => {
      const { x, y, width, height } = await overlays.nth(index).boundingBox();
      await page.mouse.move(x + width * 0.25, y + height / 2);
      await page.mouse.down();
      await page.mouse.move(x + width * 0.65, y + height / 2, { steps: 5 });
      await page.mouse.up();
    };
    await brush(0);
    await expect(count).not.toHaveText(initial);
    if (id !== 22) {
      const first = parseInt(await count.textContent());
      await brush(1);
      expect(parseInt(await count.textContent())).toBeLessThanOrEqual(first);
    }
    const filtered = await count.textContent();
    await page.setViewportSize({ width: 600, height: 700 });
    await expect(page.locator('rect.selection').first()).toBeVisible();
    await expect(count).toHaveText(filtered);
    if (id === 24) {
      await expect(page.locator('thead th')).toHaveCount(8);
      await expect(page.locator('tbody tr')).toHaveCount(Math.min(20, parseInt(filtered)));
    }
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(count).toHaveText(initial);
  });
}

test('a failed request leaves loading and reports the error', async ({ page }) => {
  await page.route('**/penguins.csv', route => route.abort());
  await page.goto(example(22));
  await expect(page.getByRole('alert')).toBeVisible();
});
