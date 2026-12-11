import { useMemo, useState } from 'react';
import { matches } from './config.js';
export function useFilters(data) {
    const [filters, setFilters] = useState({});
    const filteredData = useMemo(() => data?.filter((row) => matches(row, filters)) ?? null, [data, filters]);
    function change(key, range) {
        setFilters((previous) => {
            const next = { ...previous };
            if (range)
                next[key] = range;
            else
                delete next[key];
            return next;
        });
    }
    return { filters, filteredData, change, clear: () => setFilters({}) };
}
