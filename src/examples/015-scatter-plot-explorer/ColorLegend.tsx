import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderColorLegend } from './renderColorLegend';
import { useData } from './DataContext';
import { useInteraction } from './InteractionContext';
import {
  legendFontSize,
  legendHeight,
  legendLabel,
  legendTicksTransform,
  legendWidth,
} from './legendConfig';

// A small SVG of its own, so the legend can sit in the header next to the
// menus. The color scale and the hover state come from context.
export function ColorLegend() {
  const { colorScale } = useData();
  const { hoveredSpecies, setHoveredSpecies } = useInteraction();
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current || !colorScale) return;
    const hover = { hoveredSpecies, setHoveredSpecies };
    renderColorLegend(select(ref.current), { colorScale, ...hover });
  }, [colorScale, hoveredSpecies, setHoveredSpecies]);

  if (!colorScale) return null;

  return (
    <svg
      className="overflow-visible"
      width={legendWidth(colorScale.domain().length)}
      height={legendHeight}
      role="group"
      aria-label="Color legend showing the penguin species"
    >
      <text
        x={0}
        y={legendHeight / 2}
        dy="0.32em"
        fontSize={legendFontSize}
        className="fill-gray-700"
      >
        {legendLabel}
      </text>
      <g ref={ref} className="color-legend" transform={legendTicksTransform} />
    </svg>
  );
}
