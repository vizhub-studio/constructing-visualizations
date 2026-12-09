import { max, min } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { makeLayers } from './model';
export const margin = { top: 60, right: 20, bottom: 60, left: 85 };
const { left, right, top, bottom } = margin;

export function makeScales(
  layers: ReturnType<typeof makeLayers> | null,
  width: number,
  height: number,
) {
  if (!layers || width <= left + right || height <= top + bottom) return null;
  const low = min(layers, (layer) => min(layer, (p) => p[0]));
  const high = max(layers, (layer) => max(layer, (p) => p[1]));
  if (low === undefined || high === undefined) return null;
  return {
    x: scaleLinear()
      .domain([0, 1439])
      .range([left, width - right]),
    y: scaleLinear()
      .domain([low, high])
      .range([height - bottom, top]),
  };
}
