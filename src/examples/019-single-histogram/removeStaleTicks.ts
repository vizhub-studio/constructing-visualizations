import type { Selection } from 'd3-selection';

export function removeStaleTicks(
  axis: Selection<SVGGElement, unknown, null, undefined>,
  tickValues: number[],
) {
  const keep = new Set(tickValues);
  const seen = new Set<number>();

  axis
    .selectAll<SVGGElement, number>('g.tick')
    .filter((value) => {
      if (!keep.has(value) || seen.has(value)) return true;
      seen.add(value);
      return false;
    })
    .remove();
}
