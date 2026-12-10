import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL(
  '../../src/examples/006-loading-and-summarizing-data/useDataset.ts',
  import.meta.url,
), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
});

test('dataset hook distinguishes states and ignores superseded requests', async () => {
  let state = null;
  let pendingEffect;
  let cleanup;
  let request;
  let effectDependency;
  const requests = [];
  const modules = {
    react: {
      useMemo: (compute, [url, parser]) => {
        if (!request || url !== request.url || parser !== request.parseRow) {
          request = compute();
        }
        return request;
      },
      useState: () => [state, (next) => { state = next; }],
      useEffect: (effect, [dependency]) => {
        if (dependency !== effectDependency) {
          effectDependency = dependency;
          pendingEffect = effect;
        }
      },
    },
    'd3-fetch': {
      csv: (url, { signal }, parser) => new Promise((resolve, reject) => {
        requests.push({
          url,
          signal,
          resolve: (rows) => resolve(rows.map(parser)),
          reject,
        });
      }),
    },
  };
  const exports = {};
  runInNewContext(outputText, {
    AbortController,
    exports,
    require: (name) => modules[name],
  });
  const parser = (row) => ({ value: Number(row.value) });
  const render = (url) => {
    const result = exports.useDataset(url, parser);
    if (pendingEffect) {
      cleanup?.();
      cleanup = pendingEffect();
      pendingEffect = undefined;
    }
    return result;
  };

  assert.equal(render('/old.csv').data, null);
  assert.equal(render('/empty.csv').error, null);
  assert.equal(requests[0].signal.aborted, true);
  requests[1].resolve([]);
  await Promise.resolve();
  assert.deepEqual(render('/empty.csv').data, []);
  requests[0].resolve([{ value: '10' }]);
  await Promise.resolve();
  assert.deepEqual(render('/empty.csv').data, []);

  assert.equal(render('/missing.csv').data, null);
  requests[2].reject(new Error('404 Not Found'));
  await Promise.resolve();
  assert.equal(render('/missing.csv').error, 'Error: 404 Not Found');
  assert.equal(render('/fresh.csv').error, null);
  requests[3].resolve([{ value: '42' }]);
  await Promise.resolve();
  assert.equal(render('/fresh.csv').data[0].value, 42);
  cleanup();
  assert.equal(requests[3].signal.aborted, true);
});
