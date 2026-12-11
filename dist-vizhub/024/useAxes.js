import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
export function useAxes(plot) {
    const xAxis = useRef(null);
    const yAxis = useRef(null);
    useEffect(() => {
        if (!plot || !xAxis.current || !yAxis.current)
            return;
        select(xAxis.current)
            .call(axisBottom(plot.x).ticks(5))
            .attr('font-size', 12);
        select(yAxis.current).call(axisLeft(plot.y).ticks(4)).attr('font-size', 12);
    }, [plot]);
    return { xAxis, yAxis };
}
