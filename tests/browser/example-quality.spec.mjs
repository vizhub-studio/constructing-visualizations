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

test('004 measures a container mounted before the first observer callback', async ({ page }) => {
  await page.addInitScript(() => {
    const NativeResizeObserver = window.ResizeObserver;
    window.ResizeObserver = class extends NativeResizeObserver {
      constructor(callback) {
        super((entries, observer) => {
          window.deliverExampleMeasurement = () => callback(entries, observer);
        });
      }
    };
  });
  await page.goto(example(4));
  await page.waitForFunction(() => window.deliverExampleMeasurement);
  await expect(page.locator('svg line')).toHaveCount(0);
  await page.evaluate(() => window.deliverExampleMeasurement());
  await expect(page.locator('svg line')).toHaveCount(2);
});

test('007 plots all 342 placeable penguins', async ({ page }) => {
  await page.goto(example(7));
  await expect(page.locator('g.marks circle')).toHaveCount(342);
});

test('012 preserves hover, touch dismissal and the Voronoi toggle', async ({ page }) => {
  await page.goto(example(12));
  const cell = page.locator('g.voronoi-overlay path').first();
  const tooltip = page.getByRole('tooltip');
  await expect(cell).toHaveAttribute('stroke', 'none');
  await cell.dispatchEvent('pointerenter', { pointerType: 'mouse' });
  await expect(tooltip).toBeVisible();
  await cell.dispatchEvent('pointerleave', { pointerType: 'mouse' });
  await expect(tooltip).toHaveCount(0);
  await page.keyboard.press('v');
  await expect(cell).toHaveAttribute('stroke', 'black');
  await cell.dispatchEvent('pointerup', { pointerType: 'touch' });
  await expect(tooltip).toBeVisible();
  await page.locator('body').dispatchEvent('pointerdown', { pointerType: 'touch' });
  await expect(tooltip).toHaveCount(0);
});

test('055 defaults to median-centered RdBu and retains scheme choices', async ({ page }) => {
  await page.goto(example(55));
  const scheme = page.getByRole('combobox', { name: 'Color scheme' });
  await expect(scheme).toHaveValue('diverging');
  await expect(scheme.locator('option')).toHaveCount(4);
  await scheme.selectOption('sequential');
  await expect(scheme).toHaveValue('sequential');
  await page.reload();
  await expect(scheme).toHaveValue('diverging');
});
