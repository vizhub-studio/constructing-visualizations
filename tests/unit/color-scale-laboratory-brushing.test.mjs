import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { fillFor } from '../../src/examples/054-color-scale-laboratory/renderFills.ts';
import { throttle } from '../../src/examples/054-color-scale-laboratory/throttle.ts';
import { tint } from '../../src/examples/054-color-scale-laboratory/tint.ts';

function setup(t) {
  mock.timers.enable({ apis: ['setTimeout'] });
  t.after(() => mock.timers.reset());
  const calls = [];
  return { calls, throttled: throttle((value) => calls.push(value), 200) };
}

test('throttle fires at once, then at most once per window', (t) => {
  const { calls, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled(3);
  assert.deepEqual(calls, [1]);
  mock.timers.tick(200);
  assert.deepEqual(calls, [1, 3]);
  mock.timers.tick(200);
  assert.deepEqual(calls, [1, 3]);
  throttled(4);
  assert.deepEqual(calls, [1, 3, 4]);
});

test('flush applies the final value at once and drops the pending one', (t) => {
  const { calls, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled.flush(9);
  assert.deepEqual(calls, [1, 9]);
  mock.timers.tick(200);
  assert.deepEqual(calls, [1, 9]);
});

test('cancel drops the pending value', (t) => {
  const { calls, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled.cancel();
  mock.timers.tick(200);
  assert.deepEqual(calls, [1]);
});

test('tint mixes a color toward white', () => {
  assert.equal(tint('#000000', 0), '#000000');
  assert.equal(tint('#000000', 0.5), '#808080');
  assert.equal(tint('#336699', 1), '#ffffff');
});

test('counties outside the brush take their tint; edges are inside', () => {
  const fill = { value: 5, color: '#111111', dimmed: '#eeeeee' };
  const missing = { value: undefined, color: '#cccccc', dimmed: '#cccccc' };
  assert.equal(fillFor(fill, null), '#111111');
  assert.equal(fillFor(fill, [4, 6]), '#111111');
  assert.equal(fillFor(fill, [5, 5]), '#111111');
  assert.equal(fillFor(fill, [6, 8]), '#eeeeee');
  assert.equal(fillFor(missing, [6, 8]), '#cccccc');
});
