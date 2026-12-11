import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { margin, xAxisTicks, yAxisTicks } from './config.js';
export function Axes({ scales, height }) {
    const xAxisRef = useRef(null);
    const yAxisRef = useRef(null);
    useEffect(() => {
        if (!xAxisRef.current || !yAxisRef.current)
            return;
        const { xScale, yScale } = scales;
        select(xAxisRef.current)
            .call(axisBottom(xScale).ticks(xAxisTicks))
            .attr('font-size', 12);
        select(yAxisRef.current)
            .call(axisLeft(yScale).ticks(yAxisTicks))
            .attr('font-size', 12);
    }, [scales]);
    return (_jsxs("g", { className: "axes", children: [_jsx("g", { className: "x-axis", ref: xAxisRef, transform: 'translate(0, ' + (height - margin.bottom) + ')' }), _jsx("g", { className: "y-axis", ref: yAxisRef, transform: 'translate(' + margin.left + ', 0)' })] }));
}
