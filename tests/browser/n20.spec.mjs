import { test, expect } from '@playwright/test';
for (const width of [360, 1200]) test('all marks fit their panel at ' + width, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  await page.goto('http://localhost:5173/constructing-visualizations/?hideSidebar=true&example=25');
  await expect(page.locator('figure svg path')).toHaveCount(40);
  const outside = await page.locator('figure svg').evaluateAll(svgs => svgs.flatMap(svg => [...svg.querySelectorAll('path')].filter(p => { const b = p.getBBox(); const m = p.transform.baseVal.consolidate().matrix; const v = svg.viewBox.baseVal; return b.x + m.e < v.x || b.y + m.f < v.y || b.x + m.e + b.width > v.width || b.y + m.f + b.height > v.height; }).map(p => p.outerHTML)));
  expect(outside).toEqual([]);
});
