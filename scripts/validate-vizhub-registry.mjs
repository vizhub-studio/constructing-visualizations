import { readFile, readdir, access } from 'node:fs/promises';
const registry = JSON.parse(await readFile('docs/example-registry.json', 'utf8'));
const dirs = (await readdir('src/examples', {withFileTypes:true})).filter(x=>x.isDirectory()).map(x=>'src/examples/'+x.name);
const ids = new Set(), vizIds = new Set();
for (const entry of registry) {
 if (!/^\d{3}$/.test(entry.id) || ids.has(entry.id) || !dirs.includes(entry.directory) || !entry.directory.split('/').pop().startsWith(entry.id+'-')) throw new Error('Invalid registry entry '+entry.id);
 ids.add(entry.id);
 if (!Number.isInteger(entry.chapter) || entry.chapter<1 || entry.chapter>15 || !Number.isFinite(entry.teachingOrder)) throw new Error('Invalid teaching metadata '+entry.id);
 await access(entry.directory+'/'+entry.component+'.tsx');
 const index = await readFile('src/examples/index.ts','utf8');
 if (!index.includes("id: '"+Number(entry.id)+"'") || !index.includes(entry.component)) throw new Error('Missing index registration '+entry.id);
 const data = JSON.parse(await readFile(entry.directory+'/datasets.json','utf8'));
 for (const item of data) { if (!item.startsWith('datasets/')||item.includes('..')||item.includes('\\\\')) throw new Error('Unsafe dataset path'); await access('public/'+item); }
 if (entry.vizhub?.id) {
  if (vizIds.has(entry.vizhub.id) || entry.vizhub.url !== 'https://vizhub.com/viz/'+entry.vizhub.id) throw new Error('Invalid VizHub mapping '+entry.id);
  vizIds.add(entry.vizhub.id);
 }
}
for(const dir of dirs) if(!registry.some(e=>e.directory===dir)) throw new Error('Missing registry: '+dir);
console.log('Registry validated:', registry.length);
