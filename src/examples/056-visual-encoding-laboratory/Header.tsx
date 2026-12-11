import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { margin } from './config';
import { renderHeader } from './renderHeader';

interface Props {
  values: number[];
  showValues: boolean;
  width: number;
}

export function Header({ values, showValues, width }: Props) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    const cellWidth = width / values.length;
    renderHeader(select(groupRef.current), { values, showValues, cellWidth });
  }, [values, showValues, width]);

  return (
    <g
      ref={groupRef}
      className="header"
      transform={`translate(${margin.left},${margin.top})`}
    />
  );
}
