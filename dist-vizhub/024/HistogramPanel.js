import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { clearButton } from './clearButton.js';
import { Histogram } from './Histogram.js';
export function HistogramPanel(props) {
    const { attribute, data, filteredData, interval, onChange } = props;
    return (_jsxs("section", { className: "flex flex-col min-h-[190px]", children: [_jsxs("button", { className: clearButton, onClick: () => onChange(null), children: ["Clear ", attribute.label] }), _jsx(Histogram, { data: data, filteredData: filteredData, value: attribute.value, label: attribute.label, interval: interval, onInterval: onChange })] }));
}
