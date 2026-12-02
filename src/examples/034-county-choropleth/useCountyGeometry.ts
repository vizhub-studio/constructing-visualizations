import { useEffect, useState } from 'react';
import { json } from 'd3-fetch';
import { orientCounties, type Counties } from './geo';

export function useCountyGeometry() {
  const [data, setData] = useState<Counties | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    json<Counties>(import.meta.env.BASE_URL + 'datasets/us-county-geometry/geojson-counties-fips.json', init).then(geometry => {
      if (!geometry) throw new Error('County geometry is missing');
      return orientCounties(geometry);
    })
      .then(result => { if (!controller.signal.aborted) setData(result); })
      .catch(err => { if (!controller.signal.aborted) setError(String(err)); });
    return () => controller.abort();
  }, []);
  return { data, error };
}
