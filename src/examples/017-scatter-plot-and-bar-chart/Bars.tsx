import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';

// React owns this container group; D3 fills it with the bars. The component
// re-runs the render whenever the aggregated data, scales, or hover state
// change.
export function Bars(props: RenderBarsOptions) {
  const { data, xScale, yScale, colorScale } = props;
  const { hoveredSpecies, onHoverSpecies } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
      hoveredSpecies,
      onHoverSpecies,
    });
  }, [data, xScale, yScale, colorScale, hoveredSpecies, onHoverSpecies]);

  return <g ref={ref} className="bars" />;
}
