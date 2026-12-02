// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n1.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=23';
const settle = 2000; // 750 ms + 19 × 40 ms stagger, with margin
const updateSettle = 300; // 70 ms update, with margin

const geometry = page => page.evaluate(() => [...document.querySelectorAll('svg')]
  .filter(svg => svg.querySelector('rect.baseline'))
  .map(svg => {
    const read = selector => Object.fromEntries([...svg.querySelectorAll(selector)].map(rect => [rect.dataset.key, {
      x: Number(rect.getAttribute('x')), width: Number(rect.getAttribute('width')),
      y: Number(rect.getAttribute('y')), height: Number(rect.getAttribute('height')),
    }]));
    return { baseline: read('rect.baseline'), selected: read('rect.selected'), width: svg.getBoundingClientRect().width };
  }));

const expectSelectedEqualsBaseline = charts => {
  for (const chart of charts) {
    expect(Object.keys(chart.selected)).toEqual(Object.keys(chart.baseline));
    for (const [key, rect] of Object.entries(chart.selected)) {
      expect(Math.abs(rect.height - chart.baseline[key].height)).toBeLessThan(0.5);
    }
  }
};

async function brush(page, index, from = 0.25, to = 0.65, steps = 5) {
  const { x, y, width, height } = await page.locator('rect.overlay').nth(index).boundingBox();
  await page.mouse.move(x + width * from, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * to, y + height / 2, { steps });
  await page.mouse.up();
}

test('entering bins grow from zero with a stagger, then match the full data', async ({ page }) => {
  await page.goto(example);
  await page.locator('rect.selected').first().waitFor({ state: 'attached' });
  const early = await geometry(page);
  const heights = early.flatMap(chart => Object.values(chart.selected).map(rect => rect.height));
  expect(heights.some(height => height === 0)).toBe(true);
  await page.waitForTimeout(settle);
  expectSelectedEqualsBaseline(await geometry(page));
});

test('reduced motion draws final heights immediately', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(example);
  await page.locator('rect.selected').first().waitFor({ state: 'attached' });
  const charts = await geometry(page);
  expectSelectedEqualsBaseline(charts);
  expect(charts.some(chart => Object.values(chart.baseline).some(rect => rect.height > 0))).toBe(true);
});

test('brushing animates highlighted bins without changing bin keys', async ({ page }) => {
  await page.goto(example);
  await page.waitForTimeout(settle);
  const before = await geometry(page);
  await brush(page, 0);
  await page.waitForTimeout(updateSettle);
  const after = await geometry(page);
  let lowered = false;
  after.forEach((chart, i) => {
    expect(Object.keys(chart.selected)).toEqual(Object.keys(before[i].selected));
    for (const [key, rect] of Object.entries(chart.selected)) {
      expect(rect.height).toBeLessThanOrEqual(chart.baseline[key].height + 0.5);
      if (rect.height < chart.baseline[key].height - 0.5) lowered = true;
    }
    expect(chart.baseline).toEqual(before[i].baseline);
  });
  expect(lowered).toBe(true);
  await brush(page, 1);
  await page.waitForTimeout(updateSettle);
  const intersected = await geometry(page);
  intersected.forEach((chart, i) => {
    for (const [key, rect] of Object.entries(chart.selected)) {
      expect(rect.height).toBeLessThanOrEqual(after[i].selected[key].height + 0.5);
    }
  });
});

test('rapid brushing leaves no stale animation behind', async ({ page }) => {
  await page.goto(example);
  await page.waitForTimeout(settle);
  const { x, y, width, height } = await page.locator('rect.overlay').first().boundingBox();
  await page.mouse.move(x + width * 0.2, y + height / 2);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(x + width * (i % 2 ? 0.8 : 0.4), y + height / 2);
  await page.mouse.up();
  await page.waitForTimeout(updateSettle);
  const first = await geometry(page);
  await page.waitForTimeout(updateSettle);
  expect(await geometry(page)).toEqual(first);
  for (const chart of first) {
    for (const rect of Object.values(chart.selected)) expect(Number.isFinite(rect.height) && rect.height >= 0).toBe(true);
  }
});

test('resizing snaps geometry and keeps the filter', async ({ page }) => {
  await page.goto(example);
  await page.waitForTimeout(settle);
  await brush(page, 0);
  const count = page.getByText(/^\d+ of \d+ matching records$/);
  const filtered = await count.textContent();
  await page.setViewportSize({ width: 600, height: 700 });
  await page.waitForTimeout(100);
  const charts = await geometry(page);
  for (const chart of charts) {
    expect(Object.keys(chart.selected)).toEqual(Object.keys(chart.baseline));
    for (const [key, rect] of Object.entries(chart.selected)) {
      expect(rect.x).toBeCloseTo(chart.baseline[key].x, 3);
      expect(rect.x + rect.width).toBeLessThanOrEqual(chart.width + 0.5);
    }
  }
  await expect(count).toHaveText(filtered);
  await expect(page.locator('rect.selection').first()).toBeVisible();
});

test('clear filters restores full heights', async ({ page }) => {
  await page.goto(example);
  await page.waitForTimeout(settle);
  await brush(page, 0);
  await page.waitForTimeout(updateSettle);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.waitForTimeout(updateSettle);
  expectSelectedEqualsBaseline(await geometry(page));
});
