import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { selectedColor } from './plotStyle.js';
import { renderMarks } from './renderMarks.js';
export function useSelectedLayer(layer, plot, selected, timing) {
    const renderedPlot = useRef(null);
    useEffect(() => {
        if (!plot || !selected || !layer.current)
            return;
        renderMarks(select(layer.current), {
            ...plot,
            bins: selected,
            className: 'selected',
            color: selectedColor,
            timing,
            immediate: renderedPlot.current !== plot,
        });
        renderedPlot.current = plot;
    }, [layer, plot, selected, timing]);
}
