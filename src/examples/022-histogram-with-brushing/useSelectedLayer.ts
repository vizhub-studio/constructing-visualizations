import { useEffect, useRef, type RefObject } from 'react';
import { select } from 'd3-selection';
import type { HistogramBin } from './bins';
import { selectedColor } from './plotStyle';
import { renderMarks } from './renderMarks';
import type { MotionTiming } from './transitions';
import type { Plot } from './useHistogramScales';

// Highlighted bins follow every active filter. They animate when the filter
// changes and snap when the plot itself changed (resize).
export function useSelectedLayer(
  layer: RefObject<SVGGElement | null>,
  plot: Plot | null,
  selected: HistogramBin[] | null,
  timing: MotionTiming | null,
) {
  const renderedPlot = useRef<object | null>(null);
  useEffect(() => {
    if (!plot || !selected || !layer.current) return;
    renderMarks(select(layer.current), {
      ...plot,
      bins: selected,
      className: 'selected',
      color: selectedColor,
      timing,
      immediate: renderedPlot.current !== plot,
    });
    renderedPlot.current = plot;
  }, [layer, plot, selected, timing]);
}
