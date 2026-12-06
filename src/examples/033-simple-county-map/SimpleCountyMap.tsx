import { useEffect, useMemo, useRef } from 'react';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { countyId, type CountyFeature } from './geo';

const padding = 8;
function renderCounties(layer: SVGGElement, features: CountyFeature[], path: (feature: CountyFeature) => string | null) {
  const counties = select(layer).selectAll<SVGPathElement, CountyFeature>('path')
    .data(features, countyId).join('path').attr('d', path)
    .attr('fill', '#d0d0d0').attr('stroke', 'white')
    .attr('stroke-width', 0.25)
    .on('mouseenter', function () { select(this).attr('fill', 'black'); })
    .on('mouseleave', function () { select(this).attr('fill', '#d0d0d0'); });
  counties.selectAll('title').data(feature => [countyId(feature)]).join('title').text(id => id);
}

export function SimpleCountyMap() {
  const { data: geometry, error } = useCountyGeometry();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const path = useMemo(() => {
    if (!geometry?.features.length || width <= 2 * padding || height <= 2 * padding) return null;
    return geoPath(geoAlbersUsa().fitExtent([[padding, padding], [width - padding, height - padding]], geometry));
  }, [geometry, width, height]);
  useEffect(() => {
    if (geometry && path && layer.current) renderCounties(layer.current, geometry.features, path);
  }, [geometry, path]);
  return <div ref={ref} className="relative w-full h-full">
    {error ? <p role="alert">{error}</p> :
      <svg width={width} height={height} role="img" aria-label="Simple county map of the United States">
        <g ref={layer} />
      </svg>}
  </div>;
}
