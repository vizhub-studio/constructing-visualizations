import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import {
  fieldDomain, fields, joinCounties, matrixCells,
} from './countyIndicators';
import { gap, titleBand } from './config';
import type { Dimensions } from './useDimensions';
import type { useCountyIndicatorsDataset } from './useCountyIndicatorsDataset';

export function useMatrixModel(
  data: ReturnType<typeof useCountyIndicatorsDataset>['data'],
  dimensions: Dimensions | null,
) {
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
        ? scaleLinear()
            .domain(domain)
            .nice()
            .range([gap, size - gap])
        : null,
    );
  }, [model, size]);
  const offset =
    dimensions && size !== null
      ? [
          (dimensions.width - size * fields.length) / 2,
          titleBand +
            (dimensions.height - titleBand - size * fields.length) / 2,
        ]
      : null;
  return { model, scales, size, offset };
}
