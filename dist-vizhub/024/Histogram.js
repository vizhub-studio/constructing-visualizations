import { jsx as _jsx } from "react/jsx-runtime";
import { HistogramPlot } from './HistogramPlot.js';
import { useDimensions } from './useDimensions.js';
import { useHistogramScales } from './useHistogramScales.js';
export function Histogram(props) {
    const { data, filteredData, value, label, interval, onInterval } = props;
    const { ref, dimensions } = useDimensions();
    const view = useHistogramScales({ data, filteredData, value, dimensions });
    return (_jsx("div", { ref: ref, className: "relative w-full flex-1 min-h-[160px]", children: dimensions && view.plot && (_jsx(HistogramPlot, { label: label, size: dimensions, view: view, interval: interval, onInterval: onInterval })) }));
}
