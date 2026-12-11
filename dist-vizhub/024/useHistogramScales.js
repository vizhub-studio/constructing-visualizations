import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import { histogramBins, selectedBins } from './bins.js';
import { margin } from './plotStyle.js';
export function useHistogramScales(options) {
    const { data, filteredData, value, dimensions } = options;
    const bins = useMemo(() => histogramBins(data, value), [data, value]);
    const plot = useMemo(() => {
        if (!dimensions)
            return null;
        const { width, height } = dimensions;
        if (!bins ||
            width <= margin.left + margin.right ||
            height <= margin.top + margin.bottom)
            return null;
        const x = scaleLinear()
            .domain(bins.domain)
            .range([margin.left, width - margin.right]);
        const y = scaleLinear()
            .domain([0, Math.max(1, ...bins.baseline.map((b) => b.length))])
            .nice()
            .range([height - margin.bottom, margin.top]);
        return { x, y };
    }, [bins, dimensions]);
    const selected = useMemo(() => (bins ? selectedBins(bins.generator, filteredData, value) : null), [bins, filteredData, value]);
    return { bins, plot, selected };
}
