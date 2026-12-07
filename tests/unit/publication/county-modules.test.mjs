import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {measure} from '../../../scripts/source-metrics.mjs';
test('county source modules are publication-sized',()=>{
 for(const dir of ['src/examples/033-simple-county-map/','src/examples/034-county-choropleth/']){
  for(const file of readdirSync(dir).filter(f=>/\.tsx?$/.test(f))){
   const [lines,width]=measure(readFileSync(dir+file,'utf8'));
   assert.ok(lines<=50&&width<=80,dir+file);
  }
 }
});
