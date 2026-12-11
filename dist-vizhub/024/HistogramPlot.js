import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { HistogramLabels } from './HistogramLabels.js';
import { margin } from './plotStyle.js';
import { useAxes } from './useAxes.js';
import { useBinLayers } from './useBinLayers.js';
import { useBrush } from './useBrush.js';
export function HistogramPlot({ label, size, view, interval, onInterval, }) {
    const { width, height } = size;
    const { baselineLayer, selectedLayer } = useBinLayers(view);
    const { xAxis, yAxis } = useAxes(view.plot);
    const brushLayer = useBrush({ plot: view.plot, size, interval, onInterval });
    return (_jsxs("svg", { className: "absolute inset-0 w-full h-full", role: "group", "aria-label": label + ' histogram', children: [_jsx(HistogramLabels, { label: label, width: width, height: height }), _jsx("g", { ref: baselineLayer, className: "baseline-bins" }), _jsx("g", { ref: selectedLayer, className: "selected-bins" }), _jsx("g", { ref: xAxis, transform: 'translate(0,' + (height - margin.bottom) + ')' }), _jsx("g", { ref: yAxis, transform: 'translate(' + margin.left + ',0)' }), _jsx("g", { ref: brushLayer })] }));
}
