import { binGeometry } from './binGeometry.js';
import { growEntering, moveUpdating } from './enterAndUpdate.js';
import { finishExit, snapToFinal } from './exitAndSnap.js';
import { binKey } from './transitions.js';
export function renderMarks(selection, { x, y, bins, className, color, timing, immediate }) {
    const geometry = binGeometry(y);
    selection
        .selectAll('rect.' + className)
        .data(bins, binKey)
        .join((enter) => {
        const bars = enter.append('rect').attr('class', className);
        bars.attr('y', geometry.baseline).attr('height', 0);
        if (timing)
            growEntering(bars, geometry, timing);
        else
            snapToFinal(bars, geometry);
        return bars;
    }, (update) => {
        if (timing)
            moveUpdating(update, geometry, timing, immediate);
        else
            snapToFinal(update, geometry);
        return update;
    }, (exit) => {
        const bars = exit.attr('class', className + '-exit');
        finishExit(bars, geometry, timing);
    })
        .attr('data-key', binKey)
        .attr('fill', color)
        .attr('x', (bin) => x(bin.x0))
        .attr('width', (bin) => Math.max(0, x(bin.x1) - x(bin.x0) - 1));
}
