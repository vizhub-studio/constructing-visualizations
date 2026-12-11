import { scaleBand, scaleLinear } from 'd3-scale';
import { language, population } from './selectRankedLanguages.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { left, right, top, bottom } from './config.ts';

export function makeScales(
  rows: LanguageCensusRow[] | undefined,
  width: number,
  height: number,
) {
  if (!rows?.length || width <= left + right || height <= top + bottom)
    return null;
  return {
    x: scaleLinear()
      .domain([0, population(rows[0])])
      .nice()
      .range([left, width - right]),
    y: scaleBand<string>()
      .domain(rows.map(language))
      .range([top, height - bottom])
      .padding(0.2),
  };
}
