import type { RefObject } from 'react';
import type { Dimensions } from './useDimensions';
import { titleBand } from './config';

const label = 'Three-by-three scatterplot matrix of county poverty, ' +
  'adult obesity and adult diabetes';

export function MatrixSvg({ dimensions, summary, offset, layer }: {
  dimensions: Dimensions;
  summary: string;
  offset: number[] | null;
  layer: RefObject<SVGGElement | null>;
}) {
  return (
    <svg
      width={dimensions.width}
      height={dimensions.height}
      role="img"
      aria-label={label}
    >
      <desc>
        {summary} Sources: U.S. Census Bureau ACS 2019–2023 5-year
        estimates; CDC PLACES 2024 (model-based estimates). Periods,
        populations and uncertainty differ. Associations are county-level.
      </desc>
      <text
        className="title"
        x={dimensions.width / 2}
        y={titleBand / 2}
        textAnchor="middle"
        fontSize={20}
      >
        US county indicators
      </text>
      {offset && (
        <g ref={layer} transform={`translate(${offset.join(',')})`} />
      )}
    </svg>
  );
}
