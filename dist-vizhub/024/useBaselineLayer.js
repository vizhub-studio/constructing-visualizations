import { useEffect } from 'react';
import { select } from 'd3-selection';
import { baselineColor } from './plotStyle.js';
import { renderMarks } from './renderMarks.js';
export function useBaselineLayer(layer, plot, bins, timing) {
    useEffect(() => {
        if (!plot || !bins || !layer.current)
            return;
        renderMarks(select(layer.current), {
            ...plot,
            bins: bins.baseline,
            className: 'baseline',
            color: baselineColor,
            timing,
            immediate: true,
        });
    }, [layer, plot, bins, timing]);
}
