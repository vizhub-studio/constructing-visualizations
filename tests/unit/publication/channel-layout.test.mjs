import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const dir='src/examples/025-labeled-marks-and-channels/';
test('channel plot centers in stretched panel and grid has scroll parent',()=>{
  assert.match(readFileSync(dir+'ChannelPanel.tsx','utf8'), /flex-1 min-h-0/);
  assert.match(readFileSync(dir+'LabeledMarksAndChannels.tsx','utf8'), /h-full overflow-auto/);
});
