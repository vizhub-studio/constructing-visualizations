import { useMemo, useRef } from 'react';
import type { ColorScale } from './ColorScale';
import { CountySvg } from './CountySvg';
import { makePath } from './projection';
import type { Interval } from './types';
import { useCountyGeometry } from './useCountyGeometry';
import { useCountyMarks } from './useCountyMarks';
import { useDimensions } from './useDimensions';

interface Props {
  lookup: Map<string, number> | null;
  colorScale: ColorScale | null;
  brushed: Interval | null;
}

export function CountyMap({ lookup, colorScale, brushed }: Props) {
  const { data: geometry, error } = useCountyGeometry();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const path = useMemo(
    () => dimensions && makePath(geometry, dimensions.width, dimensions.height),
    [geometry, dimensions],
  );
  useCountyMarks(layer, { geometry, path, lookup, colorScale, brushed });

  return (
    <div ref={ref} className="relative min-h-[220px] flex-[3_1_0%] w-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : path && dimensions ? (
        <CountySvg {...dimensions} layer={layer} />
      ) : (
        <p>Loading counties…</p>
      )}
    </div>
  );
}
