import 'd3-transition';
import type { Selection } from 'd3-selection';
import { easeLinear } from 'd3-ease';
import type { BinGeometry, Rects } from './binGeometry';
import { transitionName, type MotionTiming } from './transitions';

type ExitRects = Selection<SVGRectElement, unknown, SVGGElement, unknown>;

export function finishExit(
  exit: ExitRects,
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

export function snapToFinal(
  bars: Rects,
  { top, height }: BinGeometry,
) {
  bars
    .interrupt(transitionName)
    .attr('y', top)
    .attr('height', height);
}
