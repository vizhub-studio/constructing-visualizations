import { select } from 'd3-selection';
import type { County } from './countyIndicators';
import { changedIds } from './selection';

export function createHighlight(layer: SVGGElement, restingOpacity: number) {
  const nodes = new Map<string, SVGCircleElement[]>();
  select(layer)
    .selectAll<SVGCircleElement, County>('circle')
    .each(function (row) {
      const group = nodes.get(row.fips) ?? [];
      group.push(this);
      nodes.set(row.fips, group);
    });
  let previous: Set<string> | null = null;
  const setOpacity = (id: string, opacity: number) => {
    for (const node of nodes.get(id) ?? []) {
      node.setAttribute('opacity', String(opacity));
    }
  };
  return (next: Set<string> | null) => {
    if (previous && next) {
      const { removed, added } = changedIds(previous, next);
      removed.forEach((id) => setOpacity(id, 0.035));
      added.forEach((id) => setOpacity(id, 0.85));
    } else if (previous !== next) {
      for (const id of nodes.keys()) {
        setOpacity(id, next ? (next.has(id) ? 0.85 : 0.035) : restingOpacity);
      }
    }
    previous = next;
  };
}
