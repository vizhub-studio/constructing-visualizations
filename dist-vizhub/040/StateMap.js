import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useRef } from 'react';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { scaleSequential } from 'd3-scale';
import { select } from 'd3-selection';
import { countyId } from './geo.js';
export function StateMap({ geometry, states, counts, maximum, width, height, }) {
    const marks = useRef(null);
    const path = useMemo(() => geoPath(geoAlbersUsa().fitExtent([
        [8, 8],
        [width - 8, height - 8],
    ], geometry)), [geometry, width, height]);
    const color = useMemo(() => scaleSequential((t) => `hsl(210,70%,${95 - 60 * t}%)`).domain([
        0,
        maximum,
    ]), [maximum]);
    useEffect(() => {
        if (!marks.current)
            return;
        select(marks.current)
            .selectAll('path')
            .data(geometry.features, countyId)
            .join('path')
            .attr('d', path)
            .attr('stroke', 'white')
            .attr('stroke-width', 0.15);
    }, [geometry, path]);
    useEffect(() => {
        if (!marks.current)
            return;
        const paths = select(marks.current).selectAll('path');
        const state = (feature) => states.get(countyId(feature).slice(0, 2));
        paths
            .attr('fill', (feature) => {
            const name = state(feature);
            return name ? color(counts.get(name) ?? 0) : '#ccc';
        })
            .selectAll('title')
            .data((feature) => {
            const name = state(feature);
            return [
                name
                    ? name + ': ' + (counts.get(name) ?? 0) + ' reports'
                    : 'Unmatched state',
            ];
        })
            .join('title')
            .text((label) => label);
    }, [geometry, states, counts, color]);
    return _jsx("g", { ref: marks });
}
