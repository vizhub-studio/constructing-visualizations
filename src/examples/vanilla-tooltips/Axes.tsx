import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderAxes } from './renderAxes';
import type { Scales } from './useScales';
import { margin } from './config';

interface Props {
  scales: Scales | null;
  height: number;
}

export function Axes({ scales, height }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current && scales) renderAxes(select(ref.current), scales);
  }, [scales]);

  return (
    <g ref={ref} className="axes">
      <g
        className="x-axis"
        transform={`translate(0, ${height - margin.bottom})`}
      />
      <g className="y-axis" transform={`translate(${margin.left}, 0)`} />
    </g>
  );
}
