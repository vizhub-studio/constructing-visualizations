import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { binGap } from './config.js';
import { renderMarks } from './renderMarks.js';
export function Marks({ bins, scales }) {
    const marksRef = useRef(null);
    useEffect(() => {
        if (!marksRef.current)
            return;
        const { xScale, yScale } = scales;
        renderMarks(select(marksRef.current), { bins, xScale, yScale, binGap });
    }, [bins, scales]);
    return _jsx("g", { ref: marksRef, className: "marks" });
}
