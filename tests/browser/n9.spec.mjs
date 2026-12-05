// Run against npm run dev with @playwright/test and Chromium installed.
// npx playwright test tests/browser/n9.spec.mjs
import { test, expect } from '@playwright/test';

const example = 'http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=35';

test('Episode IV network with weighted links and visible credit', async ({ page }) => {
  await page.goto(example);
  await expect(page.locator('svg circle')).toHaveCount(21);
  await expect(page.locator('svg line')).toHaveCount(60);
  await expect(page.locator('.summary')).toHaveCount(0);
  await expect(page.locator('svg text')).toHaveCount(0);
  await expect(page.locator('svg circle[fill="#000"]')).toHaveCount(21);
  await expect(page.locator('svg circle title')).toHaveCount(21);
  await expect(page.locator('.credit')).toContainText('Evelina Gabasova');
  await expect(page.locator('.credit a', { hasText: 'CC BY 3.0' })).toHaveAttribute('href', 'https://creativecommons.org/licenses/by/3.0/');
  const widths = await page.locator('svg line').evaluateAll(lines => lines.map(line => Number(line.getAttribute('stroke-width'))));
  expect(Math.max(...widths)).toBeGreaterThan(Math.min(...widths));
  await page.waitForTimeout(3000);
  const box = await page.locator('svg').first().boundingBox();
  const positions = await page.locator('svg circle').evaluateAll(circles => circles.map(c => [Number(c.getAttribute('cx')), Number(c.getAttribute('cy'))]));
  for (const [x, y] of positions) {
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThanOrEqual(box.width);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThanOrEqual(box.height);
  }
});

test('a failed request reports the error', async ({ page }) => {
  await page.route('**/starwars_edges.csv', route => route.abort());
  await page.goto(example);
  await expect(page.getByRole('alert')).toBeVisible();
});

test('wheel zoom, transformed drag and reset', async ({ page }) => {
  await page.goto(example);
  const node = page.locator('svg circle').first();
  await expect(node).toBeVisible();
  const svg = page.locator('main svg');
  const view = svg.locator('g').first();
  await svg.hover({ position: { x: 75, y: 60 } });
  await page.mouse.wheel(0, -250);
  await expect(view).toHaveAttribute('transform', /scale\(1\./);
  const transform = await view.getAttribute('transform');
  const box = await node.boundingBox();
  await page.mouse.move(box.x + box.width/2, box.y + box.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x + 30, box.y + 20, { steps: 4 });
  await page.mouse.up();
  expect(await view.getAttribute('transform')).toBe(transform);
  await page.getByRole('button', {name:'Reset view'}).click();
  await expect(view).toHaveAttribute('transform','translate(0,0) scale(1)');
});
