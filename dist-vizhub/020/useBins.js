import { useMemo } from 'react';
import { bin } from 'd3-array';
import { binValue, targetBinCount } from './config.js';
export function useBins(data) {
    return useMemo(() => {
        if (!data)
            return null;
        const filteredData = data.filter((penguin) => Number.isFinite(binValue(penguin)));
        if (!filteredData.length)
            return null;
        return bin().value(binValue).thresholds(targetBinCount)(filteredData);
    }, [data]);
}
