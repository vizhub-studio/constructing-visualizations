import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { margin } from './plotStyle.js';
export function HistogramLabels({ label, width, height }) {
    const centerY = (height + margin.top - margin.bottom) / 2;
    return (_jsxs(_Fragment, { children: [_jsx("text", { x: (margin.left + width - margin.right) / 2, y: height - 5, fontSize: 14, textAnchor: "middle", children: label }), _jsx("text", { transform: `translate(14,${centerY}) rotate(-90)`, fontSize: 14, textAnchor: "middle", children: "Count" })] }));
}
