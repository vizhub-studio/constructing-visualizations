import { useEffect, type RefObject } from 'react';
import { brushSelection, type BrushBehavior } from 'd3-brush';
import { select } from 'd3-selection';
import type { Interval } from './histogramConfig';
import type { HistogramPlot } from './useHistogramPlot';

export function useBrushSelection(
  brushLayer: RefObject<SVGGElement | null>,
  behaviorRef: RefObject<BrushBehavior<unknown> | null>,
  plot: HistogramPlot | null,
  interval: Interval | null,
) {
  // Move the overlay only when a resize or external state update changes it.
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
  }, [plot, interval, brushLayer, behaviorRef]);
}
