import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useRef } from 'react';
import { useCountyGeometry } from './useCountyGeometry.js';
import { useDimensions } from './useDimensions.js';
import { makePath } from './projection.js';
import { renderCounties } from './renderCounties.js';
export function SimpleCountyMap() {
    const { data: geometry, error } = useCountyGeometry();
    const { ref, dimensions } = useDimensions();
    const layer = useRef(null);
    const path = useMemo(() => dimensions && makePath(geometry, dimensions.width, dimensions.height), [geometry, dimensions]);
    useEffect(() => {
        if (geometry && path && layer.current)
            renderCounties(layer.current, geometry.features, path);
    }, [geometry, path]);
    return (_jsx("div", { ref: ref, className: "relative w-full h-full", children: error ? (_jsx("p", { role: "alert", children: error })) : dimensions ? (_jsx("svg", { width: dimensions.width, height: dimensions.height, role: "img", "aria-label": "Simple county map of the United States", children: _jsx("g", { ref: layer }) })) : null }));
}
