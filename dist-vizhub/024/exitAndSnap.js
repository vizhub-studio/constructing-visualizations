import 'd3-transition';
import { easeLinear } from 'd3-ease';
import { transitionName } from './transitions.js';
export function finishExit(exit, { baseline }, motion) {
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
export function snapToFinal(bars, { top, height }) {
    bars.interrupt(transitionName).attr('y', top).attr('height', height);
}
