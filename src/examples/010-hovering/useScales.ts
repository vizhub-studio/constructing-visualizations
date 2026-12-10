import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { ORIGINAL_WIDTH, ORIGINAL_HEIGHT } from './config';

export interface Scales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScales(dimensions: Dimensions | null): Scales | null {
  return useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (!width || !height) return null;
    return {
      xScale: scaleLinear().domain([0, ORIGINAL_WIDTH]).range([0, width]),
      yScale: scaleLinear().domain([0, ORIGINAL_HEIGHT]).range([0, height]),
    };
  }, [dimensions]);
}
