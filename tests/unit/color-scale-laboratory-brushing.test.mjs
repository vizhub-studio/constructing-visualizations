import test from 'node:test';
import assert from 'node:assert/strict';
import { fillFor } from '../../src/examples/color-scale-laboratory/renderFills.ts';
import { throttle } from '../../src/examples/color-scale-laboratory/throttle.ts';
import { tint } from '../../src/examples/color-scale-laboratory/tint.ts';

function setup(t) {
  const frames = new Map();
  let nextId = 0;
  const request = Object.getOwnPropertyDescriptor(globalThis, 'requestAnimationFrame');
  const cancel = Object.getOwnPropertyDescriptor(globalThis, 'cancelAnimationFrame');
  Object.defineProperty(globalThis, 'requestAnimationFrame', {
    configurable: true,
    value: (callback) => {
      const id = nextId++;
      frames.set(id, callback);
      return id;
    },
  });
  Object.defineProperty(globalThis, 'cancelAnimationFrame', {
    configurable: true,
    value: (id) => frames.delete(id),
  });
  t.after(() => {
    for (const [name, descriptor] of [
      ['requestAnimationFrame', request], ['cancelAnimationFrame', cancel],
    ]) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  });
  const tick = () => {
    const ids = [...frames.keys()];
    for (const id of ids) {
      const callback = frames.get(id);
      frames.delete(id);
      callback?.(0);
    }
  };
  const calls = [];
  return { calls, frames, tick, throttled: throttle((value) => calls.push(value)) };
}

test('one scheduled callback per frame, with the latest value', (t) => {
  const { calls, frames, tick, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled(3);
  assert.equal(frames.size, 1);
  assert.deepEqual(calls, []);
  tick();
  assert.deepEqual(calls, [3]);
  tick();
  assert.deepEqual(calls, [3]);
  throttled(4);
  throttled(5);
  tick();
  assert.deepEqual(calls, [3, 5]);
});

test('flush applies the final value immediately and drops the pending one', (t) => {
  const { calls, frames, tick, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled.flush(9);
  assert.deepEqual(calls, [9]);
  assert.equal(frames.size, 0);
  tick();
  assert.deepEqual(calls, [9]);
  throttled(null);
  tick();
  assert.deepEqual(calls, [9, null]);
});

test('cancel drops pending work and permits the next call', (t) => {
  const { calls, frames, tick, throttled } = setup(t);
  throttled(1);
  throttled(2);
  throttled.cancel();
  throttled.cancel();
  assert.equal(frames.size, 0);
  tick();
  assert.deepEqual(calls, []);
  throttled(3);
  tick();
  assert.deepEqual(calls, [3]);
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
