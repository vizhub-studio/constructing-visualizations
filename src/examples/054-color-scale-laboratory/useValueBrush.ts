import { useEffect, useRef, type RefObject } from 'react';
import { brushX, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { select } from 'd3-selection';
import { margin } from './histogramScales';
import type { HistogramScales } from './histogramScales';
import type { Interval } from './types';

export function useValueBrush(
  layer: RefObject<SVGGElement | null>,
  scales: HistogramScales,
  brushed: Interval | null,
  onChange: (interval: Interval | null) => void,
) {
  const behavior = useRef<BrushBehavior<unknown> | null>(null);
  const dragging = useRef(false);

  useEffect(() => {
    if (!layer.current) return;
    const { x, width, height } = scales;
    const group = select(layer.current);
    const brush = brushX<unknown>()
      .extent([
        [margin.left, margin.top],
        [width - margin.right, height - margin.bottom],
      ])
      .on('start brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        dragging.current = event.type !== 'end';
        const pixels = event.selection as [number, number] | null;
        onChange(pixels && [x.invert(pixels[0]), x.invert(pixels[1])]);
      });
    behavior.current = brush;
    group.call(brush);
    return () => {
      dragging.current = false;
      behavior.current = null;
      group.on('.brush', null);
    };
  }, [layer, scales, onChange]);

  useEffect(() => {
    if (!layer.current || !behavior.current || dragging.current) return;
    const { x } = scales;
    const pixels: [number, number] | null = brushed
      ? [x(brushed[0]), x(brushed[1])]
      : null;
    behavior.current.move(select(layer.current), pixels);
  }, [layer, scales, brushed]);
}
