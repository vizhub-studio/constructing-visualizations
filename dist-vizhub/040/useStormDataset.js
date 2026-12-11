import { useEffect, useState } from 'react';
import { csv, json } from 'd3-fetch';
export function parseStorm(row) {
    return {
        begin_date: row.begin_date,
        state: row.state,
        cz_name: row.cz_name,
        event_type: row.event_type,
        magnitude_type: row.magnitude_type,
        tor_f_scale: row.tor_f_scale,
        magnitude: row.magnitude?.trim() ? Number(row.magnitude) : NaN,
        injuries: row.injuries?.trim() ? Number(row.injuries) : NaN,
        deaths: row.deaths?.trim() ? Number(row.deaths) : NaN,
        property_damage: row.property_damage?.trim()
            ? Number(row.property_damage)
            : NaN,
        crop_damage: row.crop_damage?.trim() ? Number(row.crop_damage) : NaN,
    };
}
export function useStormDataset() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        const init = { signal: controller.signal };
        Promise.all([
            csv('./' +
                'datasets/noaa-storm-events/noaa_storm_events_2024.csv', init, parseStorm),
            json('./' +
                'datasets/us-county-geometry/geojson-counties-fips.json', init),
            csv('./' + 'datasets/acs-5yr-county/acs_5yr_county.csv', init),
        ])
            .then(([storms, geometry, counties]) => {
            if (!geometry)
                throw new Error('County geometry is missing');
            return { storms, geometry, counties };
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
