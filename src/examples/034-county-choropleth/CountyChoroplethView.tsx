import type { RefObject } from 'react';
import type { FeatureCollection } from 'geojson';
import { CountyHeader } from './CountyHeader';
import { CountyMap } from './CountyMap';

export function CountyChoroplethView({
  geometry,
  width,
  height,
  matched,
  error,
  layer,
  ref,
  ready,
}: {
  geometry: FeatureCollection | null;
  width: number;
  height: number;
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
        ) : !geometry || matched === null || !ready ? (
          <p>Loading counties…</p>
        ) : (
          <CountyMap {...{ geometry, width, height, matched, layer }} />
        )}
      </div>
    </main>
  );
}
