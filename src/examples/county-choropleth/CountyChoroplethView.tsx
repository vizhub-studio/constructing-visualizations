import type { Dimensions } from './useDimensions';
import type { RefObject } from 'react';
import type { FeatureCollection } from 'geojson';
import { CountyHeader } from './CountyHeader';
import { CountyMap } from './CountyMap';

export function CountyChoroplethView({
  geometry,
  dimensions,
  matched,
  error,
  layer,
  ref,
  ready,
}: {
  geometry: FeatureCollection | null;
  dimensions: Dimensions | null;
  matched: number | null;
  ready: boolean;
  error: string | null;
  layer: RefObject<SVGGElement | null>;
  ref: RefObject<HTMLDivElement | null>;
}) {
  return (
    <main className="flex flex-col w-full h-full">
      <CountyHeader />
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !geometry || matched === null ? (
          <p>Loading counties…</p>
        ) : ready && dimensions ? (
          <CountyMap {...dimensions} {...{ geometry, matched, layer }} />
        ) : null}
      </div>
    </main>
  );
}
