import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const script = fileURLToPath(new URL('../../../scripts/validate-source-readability.mjs',import.meta.url));
const path = 'src/examples/001-one/nested/marks.ts';
function fixture(t, source, baseline = {}) {
  const cwd = mkdtempSync(join(tmpdir(),'readability-'));
  t.after(() => rmSync(cwd,{recursive:true,force:true}));
  for (const dir of ['src/examples/001-one/nested','src/examples/002-two','docs']) {
    mkdirSync(join(cwd,dir),{recursive:true});
  }
  writeFileSync(join(cwd,path),source);
  writeFileSync(join(cwd,'src/examples/index.ts'),'x'.repeat(90));
  writeFileSync(join(cwd,'src/examples/002-two/chart.ts'),'export type Point = number;\n');
  writeFileSync(join(cwd,'docs/source-baseline.json'),JSON.stringify(baseline));
  return spawnSync(process.execPath,[script],{cwd,encoding:'utf8'});
}
test('nested source is audited in order and registry is excluded',t=>{
  const result=fixture(t,'export const mark = 1;\n');
  assert.equal(result.status,0,result.stderr);
  const rows=result.stdout.trim().split('\n');
  assert.equal(rows.length,2);
  assert.ok(rows[0].includes(path));
});
for(const source of ["export type { Point } from '../../002-two/chart';","import type { Point } from '../../002-two/chart';"]) {
  test(source,t=>assert.match(fixture(t,source).stderr,/imports/));
}
test('new, worsened, improved and deleted violations',t=>{
  assert.match(fixture(t,'x'.repeat(81)).stderr,/exceeds/);
  assert.match(fixture(t,'x'.repeat(82),{[path]:[50,81]}).stderr,/exceeds/);
  assert.equal(fixture(t,'x'.repeat(81),{[path]:[50,81]}).status,0);
  assert.match(fixture(t,'short',{[path]:[50,81]}).stderr,/reduce baseline/);
  assert.match(fixture(t,'short',{'src/examples/001-one/gone.ts':[50,90]}).stderr,/obsolete/);
});
