import { scaleLinear } from 'd3-scale';
import { ORIGINAL_WIDTH, ORIGINAL_HEIGHT } from './config.ts';

export function scalesForSize(width: number, height: number) {
  if (!width || !height) return null;
  return {
    xScale: scaleLinear().domain([0, ORIGINAL_WIDTH]).range([0, width]),
    yScale: scaleLinear().domain([0, ORIGINAL_HEIGHT]).range([0, height]),
  };
}
