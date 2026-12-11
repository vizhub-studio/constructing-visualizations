import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { attributes } from './config.js';
import { columns } from './columns.js';
export function RecordsTable({ filteredData, rowIds }) {
    const shown = filteredData.slice(0, 20);
    return (_jsxs("section", { className: "flex-[1_1_0%] min-h-0 overflow-auto", children: [_jsxs("p", { children: ["Showing ", shown.length, " of ", filteredData.length, " matching records"] }), _jsxs("table", { className: "w-full text-sm", children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((key) => (_jsx("th", { className: "text-left p-1", children: attributes.find((a) => a.key === key)?.label ??
                                    key.charAt(0).toUpperCase() + key.slice(1) }, key))) }) }), _jsx("tbody", { children: shown.map((row) => (_jsx("tr", { className: "border-t", children: columns.map((column) => (_jsx("td", { className: typeof row[column] === 'number'
                                    ? 'p-1 text-right tabular-nums'
                                    : 'p-1', children: typeof row[column] === 'number'
                                    ? Number.isFinite(row[column])
                                        ? Number(row[column]).toLocaleString('en-US', {
                                            minimumFractionDigits: column.startsWith('bill_')
                                                ? 1
                                                : 0,
                                            maximumFractionDigits: 1,
                                        })
                                        : '—'
                                    : row[column] }, column))) }, rowIds.get(row)))) })] })] }));
}
