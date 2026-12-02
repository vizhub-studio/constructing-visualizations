// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n10.spec.mjs
import { test, expect } from '@playwright/test';

const example = id => 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=' + id;
const settle = 2000;
const updateSettle = 300;

const heights = (page, selector) => page.locator(selector).evaluateAll(rects =>
  Object.fromEntries(rects.map(rect => [rect.closest('svg').getAttribute('aria-label') + rect.dataset.key, Number(rect.getAttribute('height'))])));

for (const id of [22, 24]) {
  test(`${id}: bins grow in, follow the brush and reset`, async ({ page }) => {
    await page.goto(example(id));
    await page.locator('rect.selected').first().waitFor({ state: 'attached' });
    const early = Object.values(await heights(page, 'rect.selected'));
    expect(early.some(height => height === 0)).toBe(true);
    await page.waitForTimeout(settle);
    const baseline = await heights(page, 'rect.baseline');
    expect(await heights(page, 'rect.selected')).toEqual(baseline);
    const { x, y, width, height } = await page.locator('rect.overlay').first().boundingBox();
    await page.mouse.move(x + width * 0.25, y + height / 2);
    await page.mouse.down();
    await page.mouse.move(x + width * 0.6, y + height / 2, { steps: 5 });
    await page.mouse.up();
    await page.waitForTimeout(updateSettle);
    const brushed = await heights(page, 'rect.selected');
    expect(Object.keys(brushed)).toEqual(Object.keys(baseline));
    expect(Object.entries(brushed).some(([key, value]) => value < baseline[key] - 0.5)).toBe(true);
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await page.waitForTimeout(updateSettle);
    expect(await heights(page, 'rect.selected')).toEqual(baseline);
  });

  test(`${id}: reduced motion draws final heights immediately`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(example(id));
    await page.locator('rect.selected').first().waitFor({ state: 'attached' });
    expect(await heights(page, 'rect.selected')).toEqual(await heights(page, 'rect.baseline'));
  });
}

test('24: the table still follows the filters', async ({ page }) => {
  await page.goto(example(24));
  const count = page.getByText(/^\d+ of \d+ matching records$/);
  const initial = await count.textContent();
  const { x, y, width, height } = await page.locator('rect.overlay').first().boundingBox();
  await page.mouse.move(x + width * 0.25, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.6, y + height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(count).not.toHaveText(initial);
  await expect(page.locator('tbody tr')).toHaveCount(Math.min(20, parseInt(await count.textContent())));
});
