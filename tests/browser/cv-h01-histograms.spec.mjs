import { test, expect } from '@playwright/test';

const example = id => '?hideSidebar=true&example=' + id;
const charts = page => page.locator('svg[aria-label*="histogram" i]');
const marks = page => page.locator('g.marks rect, g.bars rect');
const validGeometry = bars => bars.evaluateAll(nodes => nodes.length > 0 &&
  nodes.every(node => ['x', 'y', 'width', 'height'].every(name => {
    const value = node.getAttribute(name);
    return value !== null && Number.isFinite(Number(value)) &&
      (name === 'x' || name === 'y' || Number(value) >= 0);
  })));

for (const [id, role, count] of [
  [19, 'group', 1], [20, 'img', 1], [21, 'img', 4],
  [22, 'group', 1], [23, 'group', 4], [24, 'group', 4],
]) {
  test(id + ': rendered SVG roles', async ({ page }) => {
    await page.setViewportSize({ width: 1000, height: 900 });
    await page.goto(example(id));
    await expect(charts(page)).toHaveCount(count);
    for (const svg of await charts(page).all()) {
      await expect(svg).toHaveAttribute('role', role);
      await expect(svg).toHaveAttribute('aria-label', /.+/);
    }
  });
}

for (const [id, marginWidth, marginHeight] of [[19, 110, 130], [20, 100, 120]]) {
  test(id + ': narrow bins, collapsed plot and restoration', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error' && /attribute|NaN|negative value/i.test(message.text()))
        errors.push(message.text());
    });
    await page.setViewportSize({ width: 960, height: 650 });
    await page.goto(example(id));
    const bars = marks(page);
    await expect(bars).toHaveCount(19);
    // One pixel of plot width: all bins are narrower than the gap.
    await page.setViewportSize({ width: marginWidth + 1, height: 650 });
    await expect.poll(() => validGeometry(bars)).toBe(true);
    await expect.poll(() => bars.evaluateAll(nodes =>
      nodes.length > 0 && nodes.every(node => Number(node.getAttribute('width')) === 0),
    )).toBe(true);
    await page.setViewportSize({ width: marginWidth, height: 650 });
    await expect(bars).toHaveCount(0);
    await page.setViewportSize({ width: 960, height: 650 });
    await expect(bars).toHaveCount(19);
    await expect.poll(() => validGeometry(bars)).toBe(true);
    await page.setViewportSize({ width: 960, height: marginHeight });
    await expect(bars).toHaveCount(0);
    await page.setViewportSize({ width: 960, height: 650 });
    await expect(bars).toHaveCount(19);
    await expect.poll(() => bars.evaluateAll(nodes =>
      nodes.some(node => Number(node.getAttribute('height')) > 0),
    )).toBe(true);
    expect(errors).toEqual([]);
  });
}

for (const id of [21, 23, 24]) {
  test(id + ': computed grid switches at the small breakpoint', async ({ page }) => {
    await page.setViewportSize({ width: 639, height: 1000 });
    await page.goto(example(id));
    const grid = page.locator('[class~="sm:grid-cols-2"]');
    await expect(grid.locator(':scope > *')).toHaveCount(4);
    const columns = () => grid.evaluate(node =>
      getComputedStyle(node).gridTemplateColumns.trim().split(/\s+/).length);
    await expect.poll(columns).toBe(1);
    await page.setViewportSize({ width: 640, height: 1000 });
    await expect.poll(columns).toBe(2);
    await page.setViewportSize({ width: 639, height: 1000 });
    await expect.poll(columns).toBe(1);
  });
}

test('019: hover readout, attribute menu and bin-count slider', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto(example(19));
  const readout = page.locator('p[aria-live="polite"]');
  const bars = page.locator('g.bars rect:not(.exiting)');
  await expect(readout).toHaveText('342 penguins · 19 bins');
  await expect(bars).toHaveCount(19);
  await expect.poll(() => bars.evaluateAll(nodes =>
    nodes.some(node => Number(node.getAttribute('height')) > 30),
  )).toBe(true);
  const index = await bars.evaluateAll(nodes =>
    nodes.reduce((best, node, i) =>
      Number(node.getAttribute('height')) > Number(nodes[best].getAttribute('height'))
        ? i : best, 0));
  await bars.nth(index).hover();
  await expect(readout).toHaveText(/: \d+ penguins$/);
  await expect(bars.nth(index)).toHaveAttribute('fill', '#000');
  await page.getByRole('combobox', { name: 'Attribute' }).hover();
  await expect(readout).toHaveText('342 penguins · 19 bins');
  await expect(bars.nth(index)).toHaveAttribute('fill', '#d0d0d0');
  await page.getByRole('combobox', { name: 'Attribute' }).selectOption('flipper_length_mm');
  await expect(charts(page)).toHaveAttribute('aria-label', /Flipper Length/);
  await expect(readout).toHaveText(/^342 penguins · \d+ bins$/);
  await expect(page.locator('g.bars rect.exiting')).toHaveCount(0);
  await page.getByRole('combobox', { name: 'Attribute' }).selectOption('body_mass_g');
  await expect(readout).toHaveText('342 penguins · 19 bins');
  await page.getByRole('slider').fill('5');
  await expect(readout).toHaveText('342 penguins · 5 bins');
  await expect(bars).toHaveCount(5);
  await expect(page.locator('g.bars rect.exiting')).toHaveCount(0);
  await expect.poll(() => validGeometry(bars)).toBe(true);
});

async function brush(page) {
  const overlay = page.locator('rect.overlay').first();
  await overlay.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await overlay.boundingBox();
  await page.mouse.move(x + width * 0.25, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.6, y + height / 2, { steps: 6 });
  await page.mouse.up();
}

const brushFraction = svg => svg.evaluate(node => {
  const overlay = node.querySelector('rect.overlay');
  const selection = node.querySelector('rect.selection');
  const x = Number(overlay.getAttribute('x'));
  const width = Number(overlay.getAttribute('width'));
  return [
    (Number(selection.getAttribute('x')) - x) / width,
    Number(selection.getAttribute('width')) / width,
  ].map(value => Math.round(value * 1000) / 1000);
});
const selectedMatchesBaseline = page => charts(page).evaluateAll(nodes =>
  nodes.length > 0 && nodes.every(svg => {
    const baseline = [...svg.querySelectorAll('rect.baseline')];
    const selected = [...svg.querySelectorAll('rect.selected')];
    return baseline.length > 0 && baseline.length === selected.length &&
      baseline.every((rect, i) => rect.dataset.key === selected[i].dataset.key &&
        rect.getAttribute('height') === selected[i].getAttribute('height'));
  }));

for (const id of [22, 23, 24]) {
  test(id + ': reduced motion, local clear and resize reprojection', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1000, height: 1000 });
    await page.goto(example(id));
    const count = page.getByText(/^\d+ of \d+ matching records$/);
    await expect(count).toHaveText('344 of 344 matching records');
    await expect.poll(() => selectedMatchesBaseline(page)).toBe(true);
    await brush(page);
    await expect(count).not.toHaveText('344 of 344 matching records');
    const filtered = await count.textContent();
    const firstChart = charts(page).first();
    const selection = firstChart.locator('rect.selection');
    await expect(selection).toBeVisible();
    const fraction = await brushFraction(firstChart);
    expect(fraction[1]).toBeGreaterThan(0.2);
    const before = await firstChart.locator('rect.overlay').getAttribute('width');
    await page.setViewportSize({ width: 850, height: 1000 });
    await expect(firstChart.locator('rect.overlay')).not.toHaveAttribute('width', before);
    await expect.poll(() => brushFraction(firstChart)).toEqual(fraction);
    await expect(count).toHaveText(filtered);
    if (id === 24) {
      await expect(page.locator('tbody tr')).toHaveCount(Math.min(20, parseInt(filtered, 10)));
    }
    await page.getByRole('button', { name: 'Clear Body mass (g)', exact: true }).click();
    await expect(selection).toBeHidden();
    await expect(count).toHaveText('344 of 344 matching records');
    await expect.poll(() => selectedMatchesBaseline(page)).toBe(true);
  });
}
