import test from 'node:test';
import assert from 'node:assert/strict';
import { hues, markArea } from '../../src/examples/025-labeled-marks-and-channels/channels.ts';
test('hues vary only in angle and are displayable', () => {
  assert.equal(hues.length, 5);
  for (const [i, color] of hues.entries()) { assert.equal(color.h, i * 72); assert.equal(color.c, hues[0].c); assert.equal(color.l, 70); assert.ok(color.displayable()); }
  assert.ok(hues[0].c > 0);
});
test('marks use enlarged areas', () => {
  assert.equal(markArea('Shape', 0), 1170); assert.equal(markArea('Size (area)', 4), 1070); assert.equal(markArea('Hue', 0), 720); assert.equal(markArea('X position', 0), 150);
});
