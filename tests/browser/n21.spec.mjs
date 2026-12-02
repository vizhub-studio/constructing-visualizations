import { test, expect } from '@playwright/test';
test('keyboard navigation preserves every sidebar button layout', async ({ page }) => {
  await page.goto('http://localhost:5173/constructing-visualizations/');
  const nav = page.getByRole('navigation', { name: 'Examples' });
  const buttons = nav.locator('button[data-example-id]');
  const snapshot = () => nav.evaluate(el => { const origin = el.getBoundingClientRect(); return { height: el.scrollHeight, boxes: [...el.querySelectorAll('button')].map(b => { const r = b.getBoundingClientRect(); return [r.x - origin.x, r.y - origin.y, r.width, r.height]; }) }; });
  const initial = await snapshot();
  const ids = await buttons.evaluateAll(bs => bs.map(b => b.dataset.exampleId));
  await buttons.first().click();
  for (let i = 1; i < ids.length; i++) {
    await page.keyboard.press('ArrowDown');
    await expect(buttons.nth(i)).toHaveAttribute('aria-current', 'page');
    expect(await snapshot()).toEqual(initial);
  }
  for (let i = ids.length - 2; i >= 0; i--) {
    await page.keyboard.press('ArrowUp');
    await expect(buttons.nth(i)).toBeFocused();
    expect(await snapshot()).toEqual(initial);
  }
});
