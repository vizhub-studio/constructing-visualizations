import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars';
import type { BarGeometry } from './growBars';
import type { SpeciesDatum } from './speciesDatum';
import { fadedOpacity } from './config';

interface Props extends BarGeometry {
  data: SpeciesDatum[];
}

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
