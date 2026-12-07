import type { HierarchyRow } from './population.ts';

// Keep matched leaves and their ancestors, never empty parents.
export function keptAncestors(
  hierarchy: HierarchyRow[],
  matched: HierarchyRow[],
) {
  const byCode = new Map(hierarchy.map((row) => [row.m49_code, row]));
  const kept = new Set<string>();
  for (const leaf of matched) {
    let row: HierarchyRow | undefined = leaf;
    while (row && !kept.has(row.m49_code)) {
      kept.add(row.m49_code);
      row = row.parent_m49 ? byCode.get(row.parent_m49) : undefined;
    }
  }
  return kept;
}
