import 'd3-transition';
import { easeLinear } from 'd3-ease';
import { enterDelay, transitionName } from './transitions.js';
export function growEntering(enter, { top, height }, motion) {
    enter
        .transition(transitionName)
        .duration(motion.enterDuration)
        .delay((_, i) => enterDelay(i, motion))
        .attr('y', top)
        .attr('height', height);
}
export function moveUpdating(update, { top, height }, motion, immediate) {
    if (immediate) {
        update.interrupt(transitionName).attr('y', top).attr('height', height);
    }
    else {
        update
            .interrupt(transitionName)
            .transition(transitionName)
            .duration(motion.updateDuration)
            .ease(easeLinear)
            .attr('y', top)
            .attr('height', height);
    }
}
