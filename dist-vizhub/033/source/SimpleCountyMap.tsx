import { useEffect, useMemo, useRef } from 'react';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { makePath } from './projection';
import { renderCounties } from './renderCounties';

export function SimpleCountyMap() {
  const { data: geometry, error } = useCountyGeometry();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const path = useMemo(
    () => dimensions && makePath(geometry, dimensions.width, dimensions.height),
    [geometry, dimensions],
  );
  useEffect(() => {
    if (geometry && path && layer.current)
      renderCounties(layer.current, geometry.features, path);
  }, [geometry, path]);
  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : dimensions ? (
        <svg
          width={dimensions.width}
          height={dimensions.height}
          role="img"
          aria-label="Simple county map of the United States"
        >
          <g ref={layer} />
        </svg>
      ) : null}
    </div>
  );
}
