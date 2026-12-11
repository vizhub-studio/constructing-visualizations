import { useEffect, useMemo, useRef } from 'react';
import type { ColorScale } from './ColorScale';
import { CountySvg } from './CountySvg';
import { makePath } from './projection';
import { renderCounties } from './renderCounties';
import { renderFills } from './renderFills';
import type { Interval } from './types';
import { useCountyGeometry } from './useCountyGeometry';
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

  useEffect(() => {
    if (!geometry || !path || !layer.current) return;
    renderCounties(layer.current, geometry.features, path);
  }, [geometry, path]);

  useEffect(() => {
    if (!geometry || !path || !lookup || !colorScale || !layer.current) return;
    const { color } = colorScale;
    renderFills(layer.current, { lookup, color, brushed });
  }, [geometry, path, lookup, colorScale, brushed]);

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
