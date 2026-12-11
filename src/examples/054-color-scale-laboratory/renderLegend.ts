import type { Selection } from 'd3-selection';
import type { LegendModel } from './ColorScale';
import {
  legendFontSize,
  legendHeight,
  legendLabelOffset,
  seamOverlap,
} from './config';

export interface RenderLegendOptions {
  legend: LegendModel;
  width: number;
}

export function renderLegend(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { legend, width }: RenderLegendOptions,
) {
  const { colors, edges } = legend;
  const swatchWidth = width / colors.length;

  selection
    .selectAll('rect')
    .data(colors)
    .join('rect')
    .attr('x', (_, i) => i * swatchWidth)
    .attr('width', swatchWidth + seamOverlap)
    .attr('height', legendHeight)
    .attr('fill', (color) => color);

  selection
    .selectAll('text')
    .data(edges)
    .join('text')
    .attr('x', (_, i) => (i / (edges.length - 1)) * width)
    .attr('y', legendHeight + legendLabelOffset)
    .attr('text-anchor', 'middle')
    .attr('font-size', legendFontSize)
    .attr('font-family', 'sans-serif')
    .text((edge) => edge.toFixed(0));
}
