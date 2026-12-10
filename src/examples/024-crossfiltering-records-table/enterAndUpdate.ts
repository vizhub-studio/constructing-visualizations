import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { BinGeometry, Rects } from './binGeometry';
import { enterDelay, transitionName, type MotionTiming } from './transitions';

// Entering bars grow from the baseline with a stagger.
export function growEntering(
  enter: Rects,
  { top, height }: BinGeometry,
  motion: MotionTiming,
) {
  enter
    .transition(transitionName)
    .duration(motion.enterDuration)
    .delay((_, i) => enterDelay(i, motion))
    .attr('y', top)
    .attr('height', height);
}

// Updating bars are short and linear, or snap after a resize.
export function moveUpdating(
  update: Rects,
  { top, height }: BinGeometry,
  motion: MotionTiming,
  immediate: boolean,
) {
  if (immediate) {
    update.interrupt(transitionName).attr('y', top).attr('height', height);
  } else {
    // Interrupt a running transition and animate from the rendered geometry.
    update
      .interrupt(transitionName)
      .transition(transitionName)
      .duration(motion.updateDuration)
      .ease(easeLinear)
      .attr('y', top)
      .attr('height', height);
  }
}
