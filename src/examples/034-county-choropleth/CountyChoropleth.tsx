import { useEffect, useMemo, useRef } from 'react';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { scaleSequential } from 'd3-scale';
import { select } from 'd3-selection';
import { useCountyIncome } from './useCountyIncome';
import { useCountyGeometry } from './useCountyGeometry';
import { countyId, type CountyFeature } from './geo';
import { ColorLegend } from './ColorLegend';
import { useDimensions } from './useDimensions';
const ticks = [25000, 50000, 75000, 100000, 125000];
const color = scaleSequential((t: number) => `hsl(212,60%,${94 - 65*t}%)`).domain([25000,125000]).clamp(true);
const missing = '#ccc';
const padding = 8;
function renderCounties(layer: SVGGElement, features: CountyFeature[], lookup: Map<string, number>, path: (f: CountyFeature) => string | null) {
  const paths = select(layer).selectAll<SVGPathElement, CountyFeature>('path')
    .data(features, countyId).join('path').attr('d', path)
    .attr('stroke', 'white').attr('stroke-width', 0.25)
    .attr('fill', feature => {
      const value = lookup.get(countyId(feature));
      return value === undefined ? missing : color(value);
    });
  paths.selectAll('title').data(feature => {
    const id = countyId(feature), value = lookup.get(id);
    return [id + ': ' + (value === undefined ? 'No income data' : '$' + value.toLocaleString('en-US'))];
  }).join('title').text(label => label);
}
export function CountyChoropleth() {
  const { data: geometry, error: geometryError } = useCountyGeometry();
  const { data: rows, error: incomeError } = useCountyIncome();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const lookup = useMemo(() => rows && new Map(rows
    .filter(row => Number.isFinite(row.median_household_income) && row.median_household_income > 0)
    .map(row => [row.GEOID.padStart(5,'0'), row.median_household_income])), [rows]);
  const matched = useMemo(() => geometry && lookup && geometry.features.filter(f => lookup.has(countyId(f))).length, [geometry, lookup]);
  const path = useMemo(() => {
    if (!geometry?.features.length || width <= 2*padding || height <= 2*padding) return null;
    return geoPath(geoAlbersUsa().fitExtent([[padding,padding], [width-padding,height-padding]], geometry));
  }, [geometry, width, height]);
  useEffect(() => {
    if (geometry && path && lookup && layer.current) renderCounties(layer.current, geometry.features, lookup, path);
  }, [geometry, lookup, path]);
  const error = geometryError || incomeError;
  return <main className="flex flex-col w-full h-full">
    <svg className="w-full shrink-0" height={45} viewBox="0 0 600 45" aria-hidden="true">
      <text className="title" x="50%" y={30} textAnchor="middle"
        fontSize={20}>County median household income, ACS 2019–2023</text>
    </svg>
    <ColorLegend ticks={ticks} color={color} missing={missing} />
    <div ref={ref} className="relative flex-1 min-h-0">
      {error ? <p role="alert">{error}</p> : !lookup || !geometry ? <p>Loading counties…</p> :
      <svg width={width} height={height} role="img" aria-label="Median household income by county">
        <desc>{matched !== null && `${matched} / ${geometry.features.length} features matched by FIPS. `}
          Historical boundary vintage unverified.</desc>
        <g ref={layer} /></svg>}
    </div>
  </main>;
}
