import { useRef } from 'react';
import { useBrushBehavior } from './useBrushBehavior.js';
import { useBrushSync } from './useBrushSync.js';
export function useBrush({ plot, size, interval, onInterval }) {
    const brushLayer = useRef(null);
    const behavior = useBrushBehavior(brushLayer, plot, size, onInterval);
    useBrushSync(behavior, brushLayer, plot, interval);
    return brushLayer;
}
