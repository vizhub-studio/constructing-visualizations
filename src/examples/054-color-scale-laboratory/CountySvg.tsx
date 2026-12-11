import type { RefObject } from 'react';

interface Props {
  width: number;
  height: number;
  layer: RefObject<SVGGElement | null>;
}

export function CountySvg({ width, height, layer }: Props) {
  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Map of county unemployment rates"
    >
      <desc>
        BLS Local Area Unemployment Statistics, annual mean of the available
        months. Counties without a matching record are gray.
      </desc>
      <g ref={layer} stroke="white" strokeWidth={0.25} />
    </svg>
  );
}
