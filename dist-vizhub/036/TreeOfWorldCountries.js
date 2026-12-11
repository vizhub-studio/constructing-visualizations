import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { useHierarchyDataset } from './useHierarchyDataset.js';
import { renderTree } from './renderTree.js';
import { useDimensions } from './useDimensions.js';
import { LayoutMenu } from './LayoutMenu.js';
import { useTreeLayout } from './useTreeLayout.js';
export function TreeOfWorldCountries() {
    const { data, error } = useHierarchyDataset();
    const [layout, setLayout] = useState('cartesian');
    const { ref, dimensions } = useDimensions();
    const layer = useRef(null);
    const { root, error: modelError } = useTreeLayout(data, layout, dimensions);
    useEffect(() => {
        if (!root || !layer.current || !dimensions)
            return;
        const { width, height } = dimensions;
        renderTree(layer.current, root, layout === 'radial', width, height);
    }, [root, layout, dimensions]);
    return (_jsxs("main", { className: "flex flex-col w-full h-full", children: [_jsxs("header", { className: "p-2 flex flex-wrap items-center gap-3", children: [_jsx("span", { children: "World geographic hierarchy (M49); hover a node for its ancestry" }), _jsx(LayoutMenu, { layout: layout, onChange: setLayout })] }), _jsxs("div", { ref: ref, className: "relative flex-1 min-h-0", children: [_jsx("svg", { className: "absolute inset-0 w-full h-full", role: "img", "aria-label": layout + ' tidy tree of world countries', children: root && _jsx("g", { ref: layer }) }), (error || modelError) && _jsx("p", { role: "alert", children: error || modelError })] })] }));
}
