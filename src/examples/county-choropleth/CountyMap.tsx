import type { RefObject } from 'react';
import type { FeatureCollection } from 'geojson';

export function CountyMap({
  geometry,
  width,
  height,
  matched,
  layer,
}: {
  geometry: FeatureCollection;
  width: number;
  height: number;
  matched: number;
  layer: RefObject<SVGGElement | null>;
}) {
  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Median household income by county"
    >
      <desc>
        {matched} / {geometry.features.length} matched by FIPS. Historical
        boundary vintage unverified.
      </desc>
      <g ref={layer} />
    </svg>
  );
}
