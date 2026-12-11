import type { ScaleLinear } from 'd3-scale';
import type { Selection } from 'd3-selection';
import type { HistogramBin } from './bins';
import { binGeometry, type Rects } from './binGeometry';
import { growEntering, moveUpdating } from './enterAndUpdate';
import { shrinkExiting, snapToFinal } from './exitAndSnap';
import { binKey, transitionName, type MotionTiming } from './transitions';

interface Options {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
  bins: HistogramBin[];
  className: string;
  color: string;
  timing: MotionTiming | null;
  immediate: boolean;
}

export function renderMarks(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { x, y, bins, className, color, timing, immediate }: Options,
) {
  const geometry = binGeometry(y);
  selection
    .selectAll<SVGRectElement, HistogramBin>('rect.' + className)
    .data(bins, binKey)
    .join(
      (enter) => {
        const bars = enter.append('rect').attr('class', className);
        bars.attr('y', geometry.baseline).attr('height', 0);
        if (timing) growEntering(bars, geometry, timing);
        else snapToFinal(bars, geometry);
        return bars;
      },
      (update) => {
        if (timing) moveUpdating(update, geometry, timing, immediate);
        else snapToFinal(update, geometry);
        return update;
      },
      (exit) => {
        const bars = exit.attr('class', className + '-exit');
        if (timing) shrinkExiting(bars as Rects, geometry, timing);
        else bars.interrupt(transitionName).remove();
      },
    )
    .attr('data-key', binKey)
    .attr('fill', color)
    .attr('x', (bin) => x(bin.x0))
    .attr('width', (bin) => Math.max(0, x(bin.x1) - x(bin.x0) - 1));
}
