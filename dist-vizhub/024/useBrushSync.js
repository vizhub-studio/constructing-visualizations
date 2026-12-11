import { useEffect } from 'react';
import { brushSelection } from 'd3-brush';
import { select } from 'd3-selection';
export function useBrushSync(behaviorRef, brushLayer, plot, interval) {
    useEffect(() => {
        const behavior = behaviorRef.current;
        if (!behavior || !plot || !brushLayer.current)
            return;
        const layer = select(brushLayer.current);
        const current = brushSelection(brushLayer.current);
        const next = interval ? interval.map(plot.x) : null;
        if (current === null && next === null)
            return;
        if (current &&
            next &&
            current.every((v, i) => Math.abs(v - next[i]) < 0.001))
            return;
        layer.call(behavior.move, next);
    }, [behaviorRef, brushLayer, plot, interval]);
}
