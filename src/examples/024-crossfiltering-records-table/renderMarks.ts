import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { Bin } from 'd3-array';
import type { ScaleLinear } from 'd3-scale';
import type { Selection } from 'd3-selection';
import type { PenguinRow } from './usePenguinsDataset';
import {
  binKey,
  enterDelay,
  transitionName,
  type MotionTiming,
} from './transitions';

export type HistogramBin = Bin<PenguinRow, number> & { x0: number; x1: number };

interface Options {
  x: ScaleLinear<number, number>;
  y: ScaleLinear<number, number>;
  bins: HistogramBin[];
  className: string;
  color: string;
  // null renders final geometry immediately (reduced motion).
  timing: MotionTiming | null;
  // Snap existing bins instead of animating them, e.g. when a resize changed the scales.
  immediate: boolean;
}

// Transition pattern ported from histogram.js in https://vizhub.com/curran/multidimensional-filtering:
// enter grows from the baseline with a stagger, update and exit are short and linear.
export function renderMarks(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { x, y, bins, className, color, timing, immediate }: Options,
) {
  const top = (bin: HistogramBin) => y(bin.length);
  const height = (bin: HistogramBin) => y(0) - y(bin.length);
  const update = selection
    .selectAll<SVGRectElement, HistogramBin>('rect.' + className)
    .data(bins, binKey);
  // Rename exiting rects so the next render cannot select and revive them.
  const exit = update.exit<HistogramBin>().attr('class', className + '-exit');
  const enter = update
    .enter()
    .append('rect')
    .attr('class', className)
    .attr('y', y(0))
    .attr('height', 0);
  // Horizontal geometry always updates immediately.
  enter
    .merge(update)
    .attr('data-key', binKey)
    .attr('fill', color)
    .attr('x', (bin) => x(bin.x0))
    .attr('width', (bin) => Math.max(0, x(bin.x1) - x(bin.x0) - 1));

  if (!timing) {
    enter
      .merge(update)
      .interrupt(transitionName)
      .attr('y', top)
      .attr('height', height);
    exit.interrupt(transitionName).remove();
    return;
  }
  const motion: MotionTiming = timing;
  enter
    .transition(transitionName)
    .duration(motion.enterDuration)
    .delay((_, i) => enterDelay(i, motion))
    .attr('y', top)
    .attr('height', height);
  if (immediate) {
    update.interrupt(transitionName).attr('y', top).attr('height', height);
  } else {
    // Interrupt any running transition and animate from the currently rendered geometry.
    update
      .interrupt(transitionName)
      .transition(transitionName)
      .duration(motion.updateDuration)
      .ease(easeLinear)
      .attr('y', top)
      .attr('height', height);
  }
  exit
    .interrupt(transitionName)
    .transition(transitionName)
    .duration(motion.updateDuration)
    .ease(easeLinear)
    .attr('y', y(0))
    .attr('height', 0)
    .remove();
}
