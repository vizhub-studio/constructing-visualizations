import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useCallback, useMemo, useState } from 'react';
import { useStormDataset } from './useStormDataset.js';
import { useDimensions } from './useDimensions.js';
import { orientCounties } from './geo.js';
import { countReports } from './stormCounts.js';
import { StateMap } from './StateMap.js';
import { MonthlyHistogram } from './MonthlyHistogram.js';
const noReports = new Map();
export function CoordinatedMapTimeHistogram() {
    const { data, error } = useStormDataset();
    const { ref, dimensions } = useDimensions();
    const [selection, setSelection] = useState(null);
    const toggle = useCallback((month) => setSelection((current) => (current === month ? null : month)), []);
    const model = useMemo(() => {
        if (!data)
            return null;
        const states = new Map(data.counties
            .filter((row) => /^\d{1,5}$/.test(row.GEOID) && row.state.trim())
            .map((row) => [
            row.GEOID.padStart(5, '0').slice(0, 2),
            row.state.trim().toUpperCase(),
        ]));
        return {
            states,
            geometry: orientCounties(data.geometry),
            reports: countReports(data.storms),
        };
    }, [data]);
    const reports = model?.reports;
    const selected = reports &&
        (selection === null
            ? reports.total
            : (reports.byMonth.get(selection) ?? 0));
    return (_jsxs("main", { className: "flex flex-col w-full h-full", children: [_jsxs("header", { className: "p-2 flex gap-2", children: [_jsxs("span", { children: ["NOAA 2024 storm reports by state", reports && ` — ${selected} / ${reports.total}`] }), _jsx("button", { disabled: !model, onClick: () => setSelection(null), children: "All months" })] }), _jsx("div", { ref: ref, className: "relative flex-1 min-h-0", children: error ? (_jsx("p", { role: "alert", children: error })) : !model || !reports ? (_jsx("p", { children: "Loading storm reports\u2026" })) : (dimensions &&
                    dimensions.width >= 180 &&
                    dimensions.height >= 240 && (_jsxs("svg", { width: dimensions.width, height: dimensions.height, role: "group", "aria-label": "State storm reports and monthly histogram", children: [_jsx(StateMap, { geometry: model.geometry, states: model.states, maximum: reports.maximum, width: dimensions.width, height: dimensions.height * 0.62, counts: selection === null
                                ? reports.byState
                                : (reports.byMonthAndState.get(selection) ?? noReports) }), _jsx(MonthlyHistogram, { counts: reports.byMonth, selection: selection, toggle: toggle, width: dimensions.width, height: dimensions.height, top: dimensions.height * 0.62 })] }))) }), _jsx("p", { className: "text-xs p-2", children: "Each county shows its state's report count. The color scale uses the full-year maximum. Gray indicates an unmatched state. Boundaries are historical." })] }));
}
