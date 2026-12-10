import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { BinGeometry, Rects } from './binGeometry';
import { transitionName, type MotionTiming } from './transitions';

// Exiting bars shrink back to the baseline, then leave.
export function shrinkExiting(
  exit: Rects,
  { baseline }: BinGeometry,
  motion: MotionTiming,
) {
  exit
    .interrupt(transitionName)
    .transition(transitionName)
    .duration(motion.updateDuration)
    .ease(easeLinear)
    .attr('y', baseline)
    .attr('height', 0)
    .remove();
}

// Reduced motion: draw the final geometry at once.
export function snapToFinal(
  { enter, update, exit }: { enter: Rects; update: Rects; exit: Rects },
  { top, height }: BinGeometry,
) {
  enter
    .merge(update)
    .interrupt(transitionName)
    .attr('y', top)
    .attr('height', height);
  exit.interrupt(transitionName).remove();
}
