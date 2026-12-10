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
  // null draws final geometry at once (reduced motion).
  timing: MotionTiming | null;
  // Snap existing bins, e.g. after a resize.
  immediate: boolean;
}

// Ported from histogram.js in vizhub.com/curran/multidimensional-filtering:
// enter grows with a stagger, update and exit are short and linear.
export function renderMarks(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { x, y, bins, className, color, timing, immediate }: Options,
) {
  const geometry = binGeometry(y);
  const update = selection
    .selectAll<SVGRectElement, HistogramBin>('rect.' + className)
    .data(bins, binKey);
  // Rename exiting rects so the next render cannot select and revive them.
  const exit = update.exit<HistogramBin>().attr('class', className + '-exit');
  const enter = update
    .enter()
    .append('rect')
    .attr('class', className)
    .attr('y', geometry.baseline)
    .attr('height', 0);
  // Horizontal geometry always updates immediately.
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
