import { useEffect, useState } from 'react';
import { csv, json } from 'd3-fetch';
import { parseIncident } from './parseIncident';
import { orientCountries, type Countries } from './mapGeometry';
import type { Incident } from './types';

const csvPath =
  'datasets/migrant-deaths/' +
  'MissingMigrants-Global-2019-10-08T09-47-14-subset.csv';
const mapPath = 'datasets/world-country-geometry/countries-110m.geojson';

export function useIncidentDataset() {
  const [data, setData] = useState<{
    incidents: Incident[];
    countries: Countries;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const abort = new AbortController();
    const init = { signal: abort.signal };
    Promise.all([csv(csvPath, init), json<Countries>(mapPath, init)])
      .then(([rows, countries]) => {
        if (
          !countries ||
          !rows.columns.includes('Reported Date') ||
          !rows.columns.includes('Total Dead and Missing') ||
          !rows.columns.includes('Location Coordinates')
        ) {
          throw new Error('Missing incident or map data');
        }
        if (!abort.signal.aborted) {
          setData({
            incidents: rows.map(parseIncident),
            countries: orientCountries(countries),
          });
        }
      })
      .catch(() => {
        if (!abort.signal.aborted) setError(true);
      });
    return () => abort.abort();
  }, []);

  return { data, error };
}
