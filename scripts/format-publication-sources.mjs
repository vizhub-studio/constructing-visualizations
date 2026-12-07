import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import * as prettier from 'prettier';
import { buildFormatAudit } from './publication-format-audit.mjs';

const args=process.argv.slice(2), approved=[];
let apply=false;
for(let i=0;i<args.length;i++){
 if(args[i]==='--apply'&&!apply){apply=true;continue;}
 if(args[i]==='--approve-growth'&&args[i+1]&&!args[i+1].startsWith('--')){approved.push(args[++i]);continue;}
 throw new Error('Expected --apply or --approve-growth PATH');
}
if(approved.length&&!apply)throw new Error('Growth approval requires --apply');
const root='src/examples';
async function walk(dir){
 const files=[];
 for(const e of (await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  const p=join(dir,e.name);
  if(e.isDirectory())files.push(...await walk(p));
  else if(e.isFile()&&/\.[jt]sx?$/.test(e.name))files.push(p);
  else if(e.isSymbolicLink())throw new Error('Unexpected symlink '+p);
 }
 return files;
}
const baseline=JSON.parse(await readFile('docs/source-baseline.json','utf8'));
const selection=JSON.parse(await readFile('docs/publication-teaching-modules.json','utf8'));
const paths=[];
for(const e of (await readdir(root,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name)))
 if(e.isDirectory()&&/^\d{3}-/.test(e.name))paths.push(...await walk(join(root,e.name)));
const files=[];
for(const filepath of paths){
 const path=relative('.',filepath).split(sep).join('/');
 const before=await readFile(filepath,'utf8');
 const config=await prettier.resolveConfig(filepath);
 if(config?.printWidth!==80)throw new Error('Expected publication printWidth 80: '+path);
 const options={...config,filepath};
 const after=await prettier.format(before,options);
 if(await prettier.format(after,options)!==after)throw new Error('Formatter not idempotent: '+path);
 files.push({path,before,after});
}
const report=buildFormatAudit(files,baseline,selection,approved);
const json=value=>JSON.stringify(value,null,2)+'\n';
if(apply){
 // All formatting and approval preflight is complete before changing any file.
 for(const f of files)if(f.before!==f.after)await writeFile(f.path,f.after);
 await writeFile('docs/source-baseline.json',json(report.nextBaseline));
 await writeFile('docs/publication-format-audit.json',json(report));
 console.log(json(report.counts));
 if(report.counts.unapprovedGrowth)console.warn('Unapproved budget growth remains; readability gate intentionally not relaxed.');
}else{
 console.log(json(report));
}
