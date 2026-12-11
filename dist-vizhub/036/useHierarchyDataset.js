import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseRow } from './parseRow.js';
export function useHierarchyDataset() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        const init = { signal: controller.signal };
        csv('./' + 'datasets/un-m49/un_m49_hierarchy.csv', init, parseRow)
            .then((result) => {
            if (!controller.signal.aborted)
                setData(result);
        })
            .catch((err) => {
            if (!controller.signal.aborted)
                setError(String(err));
        });
        return () => controller.abort();
    }, []);
    return { data, error };
}
