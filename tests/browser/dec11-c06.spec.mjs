import { test, expect } from '@playwright/test';
for (const id of [13,15]) {
  test(id + ' legend accepts keyboard focus', async ({ page }) => {
    await page.goto('?hideSidebar=true&example=' + id);
    const tick = page.locator('g.tick[tabindex="0"]').first();
    await expect(tick).toBeVisible();
    await tick.focus();
    await expect(tick).toBeFocused();
  });
}
for (const id of [26,27,28,42]) {
  test(id + ' count axis has an unadorned zero', async ({ page }) => {
    await page.goto('?hideSidebar=true&example=' + id);
    const axis = page.locator(id === 26 || id === 42 ? '.x-axis' : '.y-axis');
    await expect(axis.getByText('0', {exact:true})).toBeVisible();
    const ticks = await axis.locator('.tick text').allTextContents();
    expect(ticks.some(t => /^0[BGk]$|G$/.test(t))).toBe(false);
  });
}

for (const id of [17,18]) {
  test(id + ' species bars accept keyboard focus', async ({ page }) => {
    await page.goto('?hideSidebar=true&example=' + id);
    const bar = page.locator('rect[tabindex="0"]').first();
    await expect(bar).toBeVisible();
    await bar.focus();
    await expect(bar).toBeFocused();
  });
}
