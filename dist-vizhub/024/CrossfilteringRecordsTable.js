import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { clearButton } from './clearButton.js';
import { useMemo } from 'react';
import { HistogramPanel } from './HistogramPanel.js';
import { RecordsTable } from './RecordsTable.js';
import { attributes } from './config.js';
import { useFilters } from './useFilters.js';
import { useDataset } from './useDataset.js';
import { parsePenguinRow } from './parsePenguinRow.js';
import { indexRows } from './indexRows.js';
import { DataStatus } from './DataStatus.js';
const dataURL = './' + 'datasets/palmer-penguins/penguins.csv';
export function CrossfilteringRecordsTable() {
    const { data, error } = useDataset(dataURL, parsePenguinRow);
    const { filters, filteredData, change, clear } = useFilters(data);
    const rowIds = useMemo(() => indexRows(data), [data]);
    if (error || !data?.length || !filteredData)
        return (_jsx("div", { className: "relative h-full w-full", children: _jsx(DataStatus, { data: data, error: error }) }));
    return (_jsxs("main", { className: "w-full h-full flex flex-col p-3 gap-2 overflow-hidden", children: [_jsxs("header", { className: "flex justify-between items-center", children: [_jsx("h1", { className: "font-semibold", children: "Crossfiltering with a Records Table" }), _jsx("button", { className: clearButton, onClick: clear, children: "Clear filters" })] }), _jsxs("p", { children: [filteredData.length, " of ", data.length, " matching records"] }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2\n    flex-[2_1_0%] min-h-0 gap-2 overflow-auto", children: attributes.map((attribute) => (_jsx(HistogramPanel, { attribute: attribute, data: data, filteredData: filteredData, interval: filters[attribute.key] ?? null, onChange: (range) => change(attribute.key, range) }, attribute.key))) }), _jsx(RecordsTable, { filteredData: filteredData, rowIds: rowIds })] }));
}
