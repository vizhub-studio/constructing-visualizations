import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFormatAudit } from '../../../scripts/publication-format-audit.mjs';
const a='src/examples/demo-five/a.ts',b='src/examples/demo-five/b.ts',c='src/examples/demo-seven/c.ts';
const registry=[{id:'005',directory:'src/examples/demo-five'},{id:'007',directory:'src/examples/demo-seven'}];
const build=(files,baseline,selection,approved=[])=>buildFormatAudit(files,baseline,selection,approved,registry);
const selection={schema:1,teachingCandidates:[a],excerptReplacementTargets:[b]};
const files=[{path:a,before:'a'.repeat(90)+'\r\n',after:'a\n'.repeat(55)},
 {path:b,before:'a\tb\n',after:'a\tb\n'},
 {path:c,before:'漢字\n',after:'x'.repeat(81)+'\n'}];
test('classifies explicit teaching files and replacements; measures physical source',()=>{
 const x=build(files,{[a]:[50,90]},selection);
 assert.equal(x.counts.teachingCandidates,1);assert.equal(x.counts.teachingOverAfter,1);
 assert.equal(x.counts.excerptReplacementTargets,1);assert.equal(x.counts.overBefore,1);
 assert.equal(x.counts.overAfter,2);assert.equal(x.counts.unapprovedGrowth,2);
 assert.deepEqual(x.records.find(r=>r.path===b).after,[1,5]);
 assert.deepEqual(x.records.find(r=>r.path===c).before,[1,4]);
 assert.deepEqual(x.groups['005'],{files:2,changed:1,overBefore:1,overAfter:1,teachingOverAfter:1,unapprovedGrowth:1});
});
test('ratchet does not silently accept wider/taller formatted modules',()=>{
 const x=build(files,{[a]:[50,90]},selection);
 assert.deepEqual(x.proposedBaseline,{[a]:[55,80],[c]:[50,81]});
 assert.deepEqual(x.nextBaseline,{});
 const approved=build(files,{[a]:[50,90]},selection,[a]);
 assert.deepEqual(approved.nextBaseline,{[a]:[55,80]});
 assert.equal(approved.counts.unapprovedGrowth,1);
});
test('obsolete baseline paths are removed and improved budgets shrink',()=>{
 const x=build([{path:a,before:'a'.repeat(100),after:'a'.repeat(85)},{path:b,before:'x',after:'x'}],{[a]:[60,100],old:[60,90]},selection);
 assert.deepEqual(x.nextBaseline,{[a]:[50,85]});assert.deepEqual(x.obsoleteBaselinePaths,['old']);
});
test('fails on stale/ambiguous selection or spurious growth approval',()=>{
 assert.throws(()=>build(files,{}, {...selection,teachingCandidates:[a,'missing']}));
 assert.throws(()=>build(files,{}, {...selection,teachingCandidates:[a,b]}));
 assert.throws(()=>build(files,{},selection,[b]));
 assert.throws(()=>build(files,{},selection,[a,a]));
 assert.throws(()=>build(files,{},selection,['missing']));
});
