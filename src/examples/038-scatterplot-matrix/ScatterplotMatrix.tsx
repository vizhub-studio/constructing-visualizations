import { useEffect, useMemo, useRef } from 'react';
import { scaleLinear } from 'd3-scale';
import type { Window } from './selection';
import { useDimensions } from './useDimensions';
import { useCountyIndicatorsDataset } from './useCountyIndicatorsDataset';
import { fieldDomain, fields, joinCounties, matrixCells }
  from './countyIndicators';
import { gap, titleBand, formatCount } from './config';
import { renderCells } from './renderCells';

export function ScatterplotMatrix() {
  const { data, error } = useCountyIndicatorsDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const active = useRef<Window | null>(null);
  const size = dimensions
    ? Math.min(dimensions.width, Math.max(0, dimensions.height - titleBand)) /
      fields.length
    : null;
  const model = useMemo(() => {
    if (!data) return null;
    const join = joinCounties(data.acs, data.cdc);
    return {
      join,
      cells: matrixCells(join.counties),
      domains: fields.map((field) => fieldDomain(join.counties, field)),
    };
  }, [data]);
  const scales = useMemo(() => {
    if (!model || size === null || size <= 2 * gap) return null;
    return model.domains.map((domain) =>
      domain
        ? scaleLinear().domain(domain).nice().range([gap, size - gap])
        : null,
    );
  }, [model, size]);
  const matrixSize = size === null ? null : size * fields.length;
  const offset =
    dimensions && matrixSize !== null
      ? [
          (dimensions.width - matrixSize) / 2,
          titleBand + (dimensions.height - titleBand - matrixSize) / 2,
        ]
      : null;
  useEffect(() => {
    if (model && scales && layer.current && size !== null && size > 2 * gap) {
      return renderCells(layer.current, model.cells, size, scales, active);
    }
  }, [model, scales, size]);
  const summary = model
    ? `${formatCount(model.join.counties.length)} counties matched on five-digit FIPS (${model.join.acsOnly.length} ACS-only, ${model.join.cdcOnly.length} CDC-only). Each point is one county regardless of population; each panel uses every county with both values.`
    : error
      ? ''
      : 'Loading county indicators…';
  return (
    <main className="flex flex-col w-full h-full">
      {error && <p role="alert">{error}</p>}
      <div ref={ref} className="relative flex-1 min-h-0">
        {dimensions && (
          <svg
            width={dimensions.width}
            height={dimensions.height}
            role="img"
            aria-label="Three-by-three scatterplot matrix of county poverty, adult obesity and adult diabetes"
          >
            <desc>
              {summary} Sources: U.S. Census Bureau ACS 2019–2023 5-year
              estimates; CDC PLACES 2024 (model-based estimates). Periods,
              populations and uncertainty differ; associations are descriptive and
              county-level.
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
            {scales && offset && (
              <g ref={layer} transform={`translate(${offset.join(',')})`} />
            )}
          </svg>
        )}
        {!model && !error && (
          <p className="absolute top-12 left-2">Loading county indicators…</p>
        )}
      </div>
    </main>
  );
}
