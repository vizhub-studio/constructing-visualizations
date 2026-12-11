import { useEffect, useState } from 'react';
import { json } from 'd3-fetch';
import { orientCounties } from './geo.js';
const url = './' +
    'datasets/us-county-geometry/geojson-counties-fips.json';
export function useCountyGeometry() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        json(url, { signal: controller.signal })
            .then((geometry) => {
            if (!geometry)
                throw new Error('County geometry is missing');
            return orientCounties(geometry);
        })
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
