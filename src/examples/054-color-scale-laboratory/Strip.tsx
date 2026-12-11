import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { ColorScale } from './ColorScale';
import type { PenguinRow } from './PenguinRow';
import { margin } from './config';
import { renderStrip } from './renderStrip';

interface Props {
  data: PenguinRow[];
  colorScale: ColorScale;
  width: number;
  height: number;
}

export function Strip({ data, colorScale, width, height }: Props) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    const { color } = colorScale;
    renderStrip(select(groupRef.current), { data, color, width, height });
  }, [data, colorScale, width, height]);

  return (
    <g
      ref={groupRef}
      className="strip"
      transform={`translate(${margin.left},${margin.top})`}
    />
  );
}
