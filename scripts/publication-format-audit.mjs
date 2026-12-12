import { measure } from './source-metrics.mjs';

export const target = [50, 80];
export const overBudget = ([lines, width]) => lines > target[0] || width > target[1];
const ceiling = ([lines, width]) => [Math.max(target[0], lines), Math.max(target[1], width)];

export function buildFormatAudit(files, baseline, selection, approved = [], registry = []) {
  const directoryIds = new Map(registry.map(e => [e.directory, e.id]));
  if (directoryIds.size !== registry.length) throw new Error('Duplicate audit directory');
  const teaching = new Set(selection.teachingCandidates);
  const replacements = new Set(selection.excerptReplacementTargets);
  const paths = new Set(files.map(f => f.path));
  if (selection.schema !== 1 || paths.size !== files.length ||
      teaching.size !== selection.teachingCandidates.length ||
      replacements.size !== selection.excerptReplacementTargets.length)
    throw new Error('Invalid or duplicate audit input');
  for (const path of [...teaching, ...replacements])
    if (!paths.has(path) || (teaching.has(path) && replacements.has(path)))
      throw new Error('Missing or ambiguous publication selection ' + path);
  const approvals = new Set(approved);
  if (approvals.size !== approved.length) throw new Error('Duplicate approval');
  const proposedBaseline = {}, nextBaseline = {}, records = [], groups = {};
  for (const f of [...files].sort((a,b) => a.path.localeCompare(b.path))) {
    const before = measure(f.before), after = measure(f.after);
    const limit = baseline[f.path] ?? target;
    const next = ceiling(after);
    const growth = next.some((n,i) => n > limit[i]);
    const accepted = approvals.has(f.path);
    if (accepted && !growth) throw new Error('No measured growth to approve: ' + f.path);
    approvals.delete(f.path);
    if (overBudget(after)) proposedBaseline[f.path] = next;
    const retained = accepted ? next : next.map((n,i) => Math.min(n,limit[i]));
    if (overBudget(retained)) nextBaseline[f.path] = retained;
    const role = teaching.has(f.path) ? 'teaching-candidate' : replacements.has(f.path) ? 'excerpt-replacement-target' : 'unselected';
    const example = directoryIds.get(f.path.split('/').slice(0,3).join('/'));
    if (!example) throw new Error('Unregistered publication source ' + f.path);
    const record = {path:f.path, example, role, before, after, changed:f.before!==f.after,
      previousBudget:limit, proposedBudget:next, growth, approvedGrowth:accepted,
      action:overBudget(after) ? after[0]>50 ? 'review coherent module split' : 'review physical width' : 'within provisional budget'};
    records.push(record);
    const group = groups[example] ??= {files:0, changed:0, overBefore:0, overAfter:0, teachingOverAfter:0, unapprovedGrowth:0};
    group.files++;group.changed+=Number(record.changed);group.overBefore+=Number(overBudget(before));group.overAfter+=Number(overBudget(after));group.teachingOverAfter+=Number(role==='teaching-candidate'&&overBudget(after));group.unapprovedGrowth+=Number(growth&&!accepted);
  }
  if (approvals.size) throw new Error('Unknown growth approval: '+[...approvals].join(', '));
  const counts = {files:records.length, changed:records.filter(r=>r.changed).length,
    overBefore:records.filter(r=>overBudget(r.before)).length,
    overAfter:records.filter(r=>overBudget(r.after)).length,
    teachingCandidates:teaching.size, excerptReplacementTargets:replacements.size,
    teachingOverAfter:records.filter(r=>r.role==='teaching-candidate'&&overBudget(r.after)).length,
    unapprovedGrowth:records.filter(r=>r.growth&&!r.approvedGrowth).length,
    previousBaselinePaths:Object.keys(baseline).length, nextBaselinePaths:Object.keys(nextBaseline).length};
  return {schema:1, target:{lines:50,columns:80,tabStop:4}, counts, groups,
    obsoleteBaselinePaths:Object.keys(baseline).filter(p=>!paths.has(p)).sort(),
    proposedBaseline, nextBaseline, records};
}
