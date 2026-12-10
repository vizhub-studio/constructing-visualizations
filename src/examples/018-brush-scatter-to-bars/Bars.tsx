import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';

type Props = Omit<RenderBarsOptions, 'baseOpacity'>;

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
