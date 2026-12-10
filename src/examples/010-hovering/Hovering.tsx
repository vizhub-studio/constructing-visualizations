import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { useScales } from './useScales';
import { useVoronoiToggle } from './useVoronoiToggle';
import { Circles } from './Circles';
import { VoronoiOverlay } from './VoronoiOverlay';
import { data } from './config';

export function Hovering() {
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const scales = useScales(width, height);
  const showVoronoi = useVoronoiToggle();
  const [hoveredCircleId, setHoveredCircleId] = useState<number | null>(null);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label="Responsive scatter plot showing 10 hoverable data points"
      >
        {scales && (
          <>
            <Circles
              data={data}
              scales={scales}
              hoveredCircleId={hoveredCircleId}
            />
            <VoronoiOverlay
              data={data}
              scales={scales}
              width={width}
              height={height}
              setHoveredCircleId={setHoveredCircleId}
              showVoronoi={showVoronoi}
            />
          </>
        )}
      </svg>
    </div>
  );
}
