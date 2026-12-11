import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { motionTiming, transitionName } from './transitions.js';
import { useBaselineLayer } from './useBaselineLayer.js';
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js';
import { useSelectedLayer } from './useSelectedLayer.js';
export function useBinLayers({ plot, bins, selected }) {
    const baselineLayer = useRef(null);
    const selectedLayer = useRef(null);
    const timing = motionTiming(usePrefersReducedMotion());
    useBaselineLayer(baselineLayer, plot, bins, timing);
    useSelectedLayer(selectedLayer, plot, selected, timing);
    useEffect(() => {
        // HistogramPlot mounts both groups for its entire lifetime.
        const layers = [baselineLayer.current, selectedLayer.current];
        return () => {
            for (const layer of layers)
                if (layer)
                    select(layer).selectAll('rect').interrupt(transitionName);
        };
    }, []);
    return { baselineLayer, selectedLayer };
}
