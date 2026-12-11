import { useEffect, useRef, type RefObject } from 'react';
import { brushX, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { select } from 'd3-selection';
import { bottom, left, right, top } from './histogramScales';
import type { HistogramScales } from './histogramScales';
import { day } from './dates';
import type { DateRange } from './types';

export function useTimeBrush(
  layer: RefObject<SVGGElement | null>,
  scales: HistogramScales | null,
  selected: DateRange | null,
  onChange: (range: DateRange | null) => void,
) {
  const behavior = useRef<BrushBehavior<unknown> | null>(null);
  const dragging = useRef(false);
  useEffect(() => {
    if (!layer.current || !scales) return;
    const { x, width, height } = scales;
    const group = select(layer.current);
    const brush = brushX<unknown>()
      .extent([
        [left, top],
        [width - right, height - bottom],
      ])
      .on('start brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        dragging.current = event.type !== 'end';
        const pixels = event.selection as [number, number] | null;
        onChange(
          pixels
            ? [
                Math.floor(+x.invert(pixels[0]) / day) * day,
                Math.ceil(+x.invert(pixels[1]) / day) * day,
              ]
            : null,
        );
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
    if (!layer.current || !scales || !behavior.current || dragging.current) {
      return;
    }
    const { x } = scales;
    const pixels: [number, number] | null = selected
      ? [x(selected[0]), x(selected[1])]
      : null;
    behavior.current.move(select(layer.current), pixels);
  }, [layer, scales, selected]);
}
