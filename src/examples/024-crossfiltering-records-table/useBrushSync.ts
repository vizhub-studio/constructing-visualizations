import { useEffect, type RefObject } from 'react';
import { brushSelection, type BrushBehavior } from 'd3-brush';
import { select } from 'd3-selection';
import type { Interval } from './config';
import type { Plot } from './useHistogramScales';

// Move the overlay only when a resize or external state update changes it.
export function useBrushSync(
  behaviorRef: RefObject<BrushBehavior<unknown> | null>,
  brushLayer: RefObject<SVGGElement | null>,
  plot: Plot | null,
  interval: Interval | null,
) {
  useEffect(() => {
    const behavior = behaviorRef.current;
    if (!behavior || !plot || !brushLayer.current) return;
    const layer = select(brushLayer.current);
    const current = brushSelection(brushLayer.current) as Interval | null;
    const next = interval ? (interval.map(plot.x) as Interval) : null;
    if (current === null && next === null) return;
    if (
      current &&
      next &&
      current.every((v, i) => Math.abs(v - next[i]) < 0.001)
    )
      return;
    layer.call(behavior.move, next);
  }, [behaviorRef, brushLayer, plot, interval]);
}
