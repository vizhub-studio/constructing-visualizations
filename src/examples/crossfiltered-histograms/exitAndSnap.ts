import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { BinGeometry, Rects } from './binGeometry';
import { transitionName, type MotionTiming } from './transitions';

export function finishExit(
  exit: Rects,
  { baseline }: BinGeometry,
  motion: MotionTiming | null,
) {
  if (!motion) {
    exit.interrupt(transitionName).remove();
    return;
  }
  exit
    .interrupt(transitionName)
    .transition(transitionName)
    .duration(motion.updateDuration)
    .ease(easeLinear)
    .attr('y', baseline)
    .attr('height', 0)
    .remove();
}

export function snapToFinal(bars: Rects, { top, height }: BinGeometry) {
  bars.interrupt(transitionName).attr('y', top).attr('height', height);
}
