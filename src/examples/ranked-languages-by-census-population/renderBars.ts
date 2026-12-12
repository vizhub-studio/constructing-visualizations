import type { Selection } from 'd3-selection';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import { language, population } from './selectRankedLanguages.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import { formatCount, noteFontSize } from './config.ts';

export function renderBars(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  rows: LanguageCensusRow[],
  x: ScaleLinear<number, number>,
  y: ScaleBand<string>,
) {
  selection
    .selectAll<SVGRectElement, LanguageCensusRow>('rect')
    .data(rows, language)
    .join('rect')
    .attr('x', x(0))
    .attr('y', (row) => y(language(row)) ?? 0)
    .attr('height', y.bandwidth())
    .attr('width', (row) => x(population(row)) - x(0))
    .attr('fill', 'black');
  selection
    .selectAll<SVGTextElement, LanguageCensusRow>('text.value')
    .data(rows, language)
    .join('text')
    .attr('class', 'value')
    .attr('x', (row) => x(population(row)) + 6)
    .attr('y', (row) => (y(language(row)) ?? 0) + y.bandwidth() / 2)
    .attr('dy', '0.35em')
    .attr('font-size', noteFontSize)
    .text((row) => formatCount(population(row)));
}
