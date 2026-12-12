import { test, expect } from '@playwright/test';

test('brushing updates county fills and clearing restores them', async ({ page }) => {
  await page.goto('./?example=54&hideSidebar=true');
  const histogram = page.getByRole('img', { name: /Histogram of county unemployment rates/ });
  const paths = page.getByRole('img', { name: 'Map of county unemployment rates' }).locator('path[fill]');
  await expect.poll(() => paths.count(), { timeout: 30000 }).toBeGreaterThan(1000);
  const fills = () => paths.evaluateAll(nodes => nodes.map(node => node.getAttribute('fill')));
  const before = await fills();
  const overlay = histogram.locator('.overlay');
  const box = await overlay.boundingBox();
  expect(box).not.toBeNull();
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.1, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, y, { steps: 5 });
  await expect.poll(fills).not.toEqual(before);
  await page.mouse.move(box.x + box.width * 0.4, y);
  await page.mouse.up();
  await expect(histogram.locator('.selection')).toBeVisible();
  await page.mouse.click(box.x + box.width * 0.8, y);
  await expect.poll(fills).toEqual(before);
});
