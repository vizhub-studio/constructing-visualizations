import { useEffect, useMemo, useRef } from 'react';
import { useCountyIncome } from './useCountyIncome';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { countyId } from './geo';
import { makePath } from './projection';
import { incomeLookup } from './incomeLookup';
import { renderCounties } from './renderCounties';
import { ticks, color, missing } from './color';
import { ColorLegend } from './ColorLegend';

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
  return (
    <main className="flex flex-col w-full h-full">
      <svg
        className="w-full shrink-0"
        height={45}
        viewBox="0 0 600 45"
        aria-hidden="true"
      >
        <text
          className="title"
          x="50%"
          y={30}
          textAnchor="middle"
          fontSize={20}
        >
          County median household income, ACS 2019–2023
        </text>
      </svg>
      <ColorLegend ticks={ticks} color={color} missing={missing} />
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !lookup || !geometry ? (
          <p>Loading counties…</p>
        ) : (
          <svg
            width={width}
            height={height}
            role="img"
            aria-label="Median household income by county"
          >
            <desc>
              {matched !== null &&
                `${matched} / ${geometry.features.length} matched by FIPS. `}
              Historical boundary vintage unverified.
            </desc>
            <g ref={layer} />
          </svg>
        )}
      </div>
    </main>
  );
}
