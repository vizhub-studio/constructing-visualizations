import { useEffect, useMemo, useRef } from 'react';
import { useCountyIncome } from './useCountyIncome';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { countyId } from './geo';
import { makePath } from './projection';
import { incomeLookup } from './incomeLookup';
import { renderCounties } from './renderCounties';
import { CountyChoroplethView } from './CountyChoroplethView';

export function CountyChoropleth() {
  const { data: geometry, error: geometryError } = useCountyGeometry();
  const { data: rows, error: incomeError } = useCountyIncome();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const lookup = useMemo(() => rows && incomeLookup(rows), [rows]);
  const matched = useMemo(
    () =>
      geometry &&
      lookup &&
      geometry.features.filter((f) => lookup.has(countyId(f))).length,
    [geometry, lookup],
  );
  const path = useMemo(
    () => makePath(geometry, width, height),
    [geometry, width, height],
  );
  useEffect(() => {
    if (geometry && path && lookup && layer.current)
      renderCounties(layer.current, geometry.features, lookup, path);
  }, [geometry, lookup, path]);
  const error = geometryError || incomeError;
  if (!geometry || !lookup || !path || matched === null)
    return (
      <p role={error ? 'alert' : undefined}>{error || 'Loading counties…'}</p>
    );
  return (
    <CountyChoroplethView
      {...{ geometry, width, height, matched, error, layer, ref }}
    />
  );
}
