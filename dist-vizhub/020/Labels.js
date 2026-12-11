import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { axisLabelFontSize, margin, titleFontSize, xAxisLabelOffset, yAxisLabelOffset, } from './config.js';
export function Labels({ width, height }) {
    const plotCenterX = margin.left + (width - margin.left - margin.right) / 2;
    const plotCenterY = margin.top + (height - margin.top - margin.bottom) / 2;
    const yLabelX = margin.left - yAxisLabelOffset;
    return (_jsxs("g", { className: "labels", children: [_jsx("text", { className: "title", x: width / 2, y: margin.top / 2, textAnchor: "middle", fontSize: titleFontSize, children: "Palmer Penguins" }), _jsx("text", { className: "x-axis-label", x: plotCenterX, y: height - margin.bottom + xAxisLabelOffset, textAnchor: "middle", fontSize: axisLabelFontSize, children: "Body Mass (g)" }), _jsx("text", { className: "y-axis-label", transform: `translate(${yLabelX}, ${plotCenterY}) rotate(-90)`, textAnchor: "middle", fontSize: axisLabelFontSize, children: "Count" })] }));
}
