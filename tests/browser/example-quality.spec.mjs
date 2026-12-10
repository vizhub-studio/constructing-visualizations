import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const registry = JSON.parse(
  readFileSync(new URL('../../docs/example-registry.json', import.meta.url), 'utf8'),
);
const example = id => '?hideSidebar=true&example=' + Number(id);

for (const { id, title } of registry) {
  test(id + ' ' + title + ' renders and resizes without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => {
      if (msg.type() === 'error' && /attribute|NaN|negative value/i.test(msg.text()))
        errors.push(msg.text());
    });
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto(example(id));
    await page.waitForLoadState('networkidle');
    await expect(page.locator('svg, canvas, main').first()).toBeAttached();
    await page.setViewportSize({ width: 360, height: 640 });
    await page.evaluate(() => new Promise(resolve =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    ));
    expect(errors).toEqual([]);
  });
}

test('034 mounts the measured container before data and draws counties', async ({ page }) => {
  await page.goto(example(34));
  const map = page.getByRole('img', { name: 'Median household income by county' });
  await expect(map.locator('path').first()).toBeVisible();
  await page.setViewportSize({ width: 360, height: 640 });
  await expect(map.locator('path').first()).toBeVisible();
});

test('020 removes invalid plots and restores them after resize', async ({ page }) => {
  await page.setViewportSize({ width: 960, height: 500 });
  await page.goto(example(20));
  const bars = page.locator('g.marks rect');
  await expect(bars.first()).toBeAttached();
  await page.setViewportSize({ width: 110, height: 125 });
  await expect.poll(async () => bars.evaluateAll(nodes =>
    nodes.every(node => Number(node.getAttribute('width')) >= 0 &&
      Number(node.getAttribute('height')) >= 0),
  )).toBe(true);
  await page.setViewportSize({ width: 80, height: 100 });
  await expect(bars).toHaveCount(0);
  await page.setViewportSize({ width: 960, height: 500 });
  await expect(bars.first()).toBeAttached();
});
