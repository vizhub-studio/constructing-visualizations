import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';

type Props = Omit<RenderBarsOptions, 'baseOpacity'>;

// The foreground layer: the same aggregation applied to the brushed rows, drawn
// solid on top of the faded background. React owns this container group; D3
// fills it with the bars.
export function Bars(props: Props) {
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
      baseOpacity: 1,
      hoveredSpecies,
      onHoverSpecies,
    });
  }, [data, xScale, yScale, colorScale, hoveredSpecies, onHoverSpecies]);

  return <g ref={ref} className="bars" />;
}
