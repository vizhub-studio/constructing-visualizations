import { scaleBand, scaleLinear } from 'd3-scale';
import { country, population } from './rankCountries';
import { populationMargin } from './margin';
import type { Population } from './parsePopulation';

export function makeScales(rows: Population[], width: number, height: number) {
  const { left, right, top, bottom } = populationMargin(width);
  if (!rows.length || width <= left + right || height <= top + bottom)
    return null;
  return {
    x: scaleLinear()
      .domain([0, population(rows[0])])
      .nice()
      .range([left, width - right]),
    y: scaleBand<string>()
      .domain(rows.map(country))
      .range([top, height - bottom])
      .padding(0.15),
  };
}
