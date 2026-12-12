import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import {
  renderColorLegend,
  type RenderColorLegendOptions,
} from './renderColorLegend';

export function ColorLegend(props: RenderColorLegendOptions) {
  const { colorScale, x, y, hoveredSpecies, setHoveredSpecies } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderColorLegend(select(ref.current), {
      colorScale,
      x,
      y,
      hoveredSpecies,
      setHoveredSpecies,
    });
  }, [colorScale, x, y, hoveredSpecies, setHoveredSpecies]);

  return <g ref={ref} className="color-legend" />;
}
