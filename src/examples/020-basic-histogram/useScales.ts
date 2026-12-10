import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import { margin } from './config';
import type { HistogramBin } from './renderMarks';

export function useScales(
  bins: HistogramBin[] | null,
  dimensions: Dimensions | null,
) {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (
      !bins?.length ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;
    const xScale = scaleLinear()
      .domain([bins[0].x0, bins[bins.length - 1].x1])
      .range([margin.left, width - margin.right]);
    const yScale = scaleLinear()
      .domain([0, Math.max(...bins.map((bin) => bin.length))])
      .nice()
      .range([height - margin.bottom, margin.top]);
    return { xScale, yScale };
  }, [bins, dimensions]);
}

export type Scales = NonNullable<ReturnType<typeof useScales>>;
