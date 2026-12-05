import test from 'node:test';
import assert from 'node:assert/strict';
import { measure } from '../../../scripts/source-metrics.mjs';
for (const [s,m] of [['',[0,0]],['a\n',[1,1]],['a\n\n',[2,1]],['a\tb',[1,5]],['e\u0301',[1,1]],['a\r\nb',[2,1]]]) test(JSON.stringify(s),()=>assert.deepEqual(measure(s),m));
test('wide glyphs use two printable columns', () => assert.deepEqual(measure('漢字'),[1,4]));
