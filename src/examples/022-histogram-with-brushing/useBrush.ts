import { useEffect, useRef, type RefObject } from 'react';
import { brushX, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { select } from 'd3-selection';
import { margin, type Interval } from './histogramConfig';
import type { HistogramPlot } from './useHistogramPlot';
import { useBrushSelection } from './useBrushSelection';

export function useBrush(
  brushLayer: RefObject<SVGGElement | null>,
  plot: HistogramPlot | null,
  width: number,
  height: number,
  interval: Interval | null,
  onInterval: (range: Interval | null) => void,
) {
  const onIntervalRef = useRef(onInterval);
  useEffect(() => {
    onIntervalRef.current = onInterval;
  }, [onInterval]);
  const behaviorRef = useRef<BrushBehavior<unknown> | null>(null);
  // Install the brush once per plot size, reading the latest callback from a
  // ref so re-renders with new selected records do not rebuild the behavior.
  useEffect(() => {
    if (!brushLayer.current) return;
    if (!plot) {
      select(brushLayer.current).selectAll('*').remove();
      return;
    }
    const layer = select(brushLayer.current);
    const behavior = brushX<unknown>()
      .extent([
        [margin.left, margin.top],
        [width - margin.right, height - margin.bottom],
      ])
      .on('brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        const pixels = event.selection as Interval | null;
        onIntervalRef.current(
          pixels ? [plot.x.invert(pixels[0]), plot.x.invert(pixels[1])] : null,
        );
      });
    behaviorRef.current = behavior;
    layer.call(behavior);
    return () => {
      layer.on('.brush', null);
      behaviorRef.current = null;
    };
  }, [plot, width, height, brushLayer]);
  useBrushSelection(brushLayer, behaviorRef, plot, interval);
}
