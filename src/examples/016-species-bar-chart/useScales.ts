import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { max } from 'd3-array';
import { scaleBand, scaleLinear } from 'd3-scale';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import { barPadding, type SpeciesDatum } from './config';
import type { Margin } from './margin';

export interface UseScalesOptions {
  data: SpeciesDatum[] | null;
  dimensions: Dimensions | null;
  margin: Margin;
  xValue: (datum: SpeciesDatum) => string;
  yValue: (datum: SpeciesDatum) => number;
}

export interface Scales {
  xScale: ScaleBand<string>;
  yScale: ScaleLinear<number, number>;
}

export function useScales({
  data,
  dimensions,
  margin,
  xValue,
  yValue,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (width <= margin.left + margin.right) return null;
    if (height <= margin.top + margin.bottom) return null;
    if (!data) return null;

    const xScale = scaleBand<string>()
      .domain(data.map(xValue))
      .range([margin.left, width - margin.right])
      .padding(barPadding);

    const yScale = scaleLinear()
      .domain([0, max(data, yValue) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}
