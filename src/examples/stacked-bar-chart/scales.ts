import { max } from 'd3-array';
import { schemeTableau10 } from 'd3-scale-chromatic';
import { scaleBand, scaleLinear, scaleOrdinal } from 'd3-scale';
import type { Model } from './model.ts';

export const margin = { left: 85, right: 20, top: 100, bottom: 60 };
const { left, right, top, bottom } = margin;
export function makeScales(model: Model, width: number, height: number) {
  const x = scaleBand<string>()
    .domain(model.countries)
    .range([left, width - right])
    .padding(0.2);
  const y = scaleLinear()
    .domain([0, max(model.bars, (bar) => bar.high) ?? 0])
    .nice()
    .range([height - bottom, top]);
  const color = scaleOrdinal<string, string>()
    .domain(model.religionKeys)
    .range(schemeTableau10);
  return { x, y, color };
}
