import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars';
import type { BarGeometry } from './growBars';
import type { SpeciesDatum } from './speciesDatum';
import { fadedOpacity } from './config';

interface Props extends BarGeometry {
  data: SpeciesDatum[];
}

// The context layer: the whole dataset, aggregated once and drawn at the same
// faded opacity the scatter plot uses for unselected marks. It gives each
// selection bar something to be compared against, and because it never
// depends on the brush, it holds still while the selection moves.
//
// It is inert (`pointer-events: none`) so hover and the brush only ever talk
// to the solid bars in front of it.
export function BackgroundBars({ data, xScale, yScale, colorScale }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
      baseOpacity: fadedOpacity,
    });
  }, [data, xScale, yScale, colorScale]);

  return <g ref={ref} className="bars-background" pointerEvents="none" />;
}
