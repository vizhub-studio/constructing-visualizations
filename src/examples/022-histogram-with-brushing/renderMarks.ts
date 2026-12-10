import type { ScaleLinear } from 'd3-scale';
import type { Selection } from 'd3-selection';
import type { HistogramBin } from './bins';
import { binGeometry } from './binGeometry';
import { growEntering, moveUpdating } from './enterAndUpdate';
import { shrinkExiting, snapToFinal } from './exitAndSnap';
import { binKey, type MotionTiming } from './transitions';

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
  const update = selection
    .selectAll<SVGRectElement, HistogramBin>('rect.' + className)
    .data(bins, binKey);
  const exit = update.exit<HistogramBin>().attr('class', className + '-exit');
  const enter = update
    .enter()
    .append('rect')
    .attr('class', className)
    .attr('y', geometry.baseline)
    .attr('height', 0);
  enter
    .merge(update)
    .attr('data-key', binKey)
    .attr('fill', color)
    .attr('x', (bin) => x(bin.x0))
    .attr('width', (bin) => Math.max(0, x(bin.x1) - x(bin.x0) - 1));
  if (!timing) return snapToFinal({ enter, update, exit }, geometry);
  growEntering(enter, geometry, timing);
  moveUpdating(update, geometry, timing, immediate);
  shrinkExiting(exit, geometry, timing);
}
