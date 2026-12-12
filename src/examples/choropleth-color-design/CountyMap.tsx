import type { RefObject } from 'react';

interface Props {
  width: number;
  height: number;
  layer: RefObject<SVGGElement | null>;
}

export function CountyMap({ width, height, layer }: Props) {
  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Median household income by county"
    >
      <g ref={layer} />
    </svg>
  );
}
