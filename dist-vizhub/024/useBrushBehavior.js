import { useEffect, useRef } from 'react';
import { brushX } from 'd3-brush';
import { select } from 'd3-selection';
import { margin } from './plotStyle.js';
export function useBrushBehavior(brushLayer, plot, size, onInterval) {
    const { width, height } = size;
    const onIntervalRef = useRef(onInterval);
    useEffect(() => {
        onIntervalRef.current = onInterval;
    }, [onInterval]);
    const behaviorRef = useRef(null);
    useEffect(() => {
        if (!plot || !brushLayer.current)
            return;
        const layer = select(brushLayer.current);
        const behavior = brushX()
            .extent([
            [margin.left, margin.top],
            [width - margin.right, height - margin.bottom],
        ])
            .on('brush end', (event) => {
            if (!event.sourceEvent)
                return;
            const pixels = event.selection;
            onIntervalRef.current(pixels ? [plot.x.invert(pixels[0]), plot.x.invert(pixels[1])] : null);
        });
        behaviorRef.current = behavior;
        layer.call(behavior);
        return () => {
            layer.on('.brush', null);
            behaviorRef.current = null;
        };
    }, [brushLayer, plot, width, height]);
    return behaviorRef;
}
