import type { Selection } from 'd3-selection';

// A slow axis transition is pleasant for a single change, but dragging the
// slider interrupts the previous transition before its exiting ticks have
// finished fading. Those abandoned ticks can pile up and overlap the current
// labels. Drop any tick that is not part of the new set before transitioning,
// so only the current scale's ticks remain. Ticks that survive then animate
// smoothly to their new positions.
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
