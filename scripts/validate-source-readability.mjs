import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import ts from 'typescript';
import { measure } from './source-metrics.mjs';
const root = 'src/examples';
const baseline = JSON.parse(readFileSync('docs/source-baseline.json','utf8'));
const errors = [];
function audit(directory,family) {
  for (const entry of readdirSync(directory,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))) {
    const path = join(directory,entry.name);
    if (entry.isDirectory()) { audit(path,family); continue; }
    if (!/\.[jt]sx?$/.test(path)) continue;
    const source = readFileSync(path,'utf8');
    const [lines,width] = measure(source);
    const budget = baseline[path] ?? [50,80];
    if (lines > budget[0] || width > budget[1]) errors.push(path+' exceeds baseline');
    if (baseline[path] && (Math.max(50,lines)<budget[0] || Math.max(80,width)<budget[1] || (lines<=50 && width<=80))) errors.push(path+' reduce baseline');
    delete baseline[path];
    for (const {fileName} of ts.preProcessFile(source,true,true).importedFiles) {
      const target = join(dirname(path),fileName);
      if (fileName.startsWith('.') && /^src\/examples\/\d{3}-/.test(target) && target.split('/')[2]!==family) errors.push(path+' imports '+fileName);
    }
    console.log([family,path,lines,width].join('\t'));
  }
}
for (const family of readdirSync(root).filter(name=>/^\d{3}-/.test(name)).sort()) audit(join(root,family),family);
errors.push(...Object.keys(baseline).map(path=>path+' remove obsolete budget'));
if (errors.length) { console.error(errors.join('\n')); process.exitCode=1; }
