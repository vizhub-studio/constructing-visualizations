import { useEffect, useMemo, useState } from 'react';
import { csv } from 'd3-fetch';
export function useDataset(url, parseRow) {
    const request = useMemo(() => ({ url, parseRow }), [url, parseRow]);
    const [result, setResult] = useState(null);
    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        csv(request.url, { signal }, request.parseRow).then((data) => {
            if (!signal.aborted)
                setResult({ request, data, error: null });
        }, (error) => {
            if (!signal.aborted)
                setResult({ request, data: null, error: String(error) });
        });
        return () => controller.abort();
    }, [request]);
    return result?.request === request
        ? { data: result.data, error: result.error }
        : { data: null, error: null };
}
