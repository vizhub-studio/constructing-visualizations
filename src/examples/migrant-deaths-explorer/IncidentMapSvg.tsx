import type { RefObject } from 'react';
import type { Dimensions } from './useDimensions';
import type { projectMap } from './projectMap';

export function IncidentMapSvg({ model, dimensions, marks, unlocated }: {
  model: ReturnType<typeof projectMap>;
  dimensions: Dimensions;
  marks: RefObject<SVGGElement | null>;
  unlocated: number;
}) {
  return (
    <svg
      width={dimensions.width}
      height={dimensions.height}
      role="img"
      aria-label="Map of reported migrant incidents"
    >
      <desc>
        IOM Missing Migrants Project, archived October 2019 subset. Recorded
        incidents are not a complete count. {unlocated} records lack usable
        coordinates and are not mapped.
      </desc>
      <path d={model.sphere} fill="#f5f5f5" />
      <g fill="#d4d4d4" stroke="white" strokeWidth={0.5}>
        {model.land.map((path, i) => (
          <path key={i} d={path} />
        ))}
      </g>
      <g ref={marks} />
    </svg>
  );
}
