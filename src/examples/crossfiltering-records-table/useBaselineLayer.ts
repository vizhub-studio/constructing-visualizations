import { useEffect, type RefObject } from 'react';
import { select } from 'd3-selection';
import type { BinSet } from './bins';
import { baselineColor } from './plotStyle';
import { renderMarks } from './renderMarks';
import type { MotionTiming } from './transitions';
import type { Plot } from './useHistogramScales';

export function useBaselineLayer(
  layer: RefObject<SVGGElement | null>,
  plot: Plot | null,
  bins: BinSet | null,
  timing: MotionTiming | null,
) {
  useEffect(() => {
    if (!plot || !bins || !layer.current) return;
    renderMarks(select(layer.current), {
      ...plot,
      bins: bins.baseline,
      className: 'baseline',
      color: baselineColor,
      timing,
      immediate: true,
    });
  }, [layer, plot, bins, timing]);
}
