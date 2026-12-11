import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useDataset } from './useDataset.js';
import { parsePenguinRow } from './parsePenguinRow.js';
import { useDimensions } from './useDimensions.js';
import { useBins } from './useBins.js';
import { useScales } from './useScales.js';
import { Marks } from './Marks.js';
import { Axes } from './Axes.js';
import { Labels } from './Labels.js';
import { DataStatus } from './DataStatus.js';
const dataURL = './' + 'datasets/palmer-penguins/penguins.csv';
export function BasicHistogram() {
    const { data, error } = useDataset(dataURL, parsePenguinRow);
    const { ref: containerRef, dimensions: size } = useDimensions();
    const bins = useBins(data);
    const scales = useScales(bins, size);
    return (_jsxs("div", { ref: containerRef, className: "relative w-full h-full", children: [_jsx(DataStatus, { data: data, error: error }), _jsx("svg", { className: "absolute inset-0 w-full h-full", role: "img", "aria-label": "Histogram of Palmer Penguins body mass", children: size && bins && scales && (_jsxs(_Fragment, { children: [_jsx(Marks, { bins: bins, scales: scales }), _jsx(Axes, { scales: scales, height: size.height }), _jsx(Labels, { width: size.width, height: size.height })] })) })] }));
}
