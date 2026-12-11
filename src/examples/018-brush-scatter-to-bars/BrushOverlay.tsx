import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBrushOverlay } from './renderBrushOverlay';
import type { ScatterScales } from './useScatterScales';
import type { DomainRect } from './brushPredicate';

interface Props {
  scales: ScatterScales;
  width: number;
  height: number;
  range: DomainRect | null;
  onBrush: (rect: DomainRect | null) => void;
}

export function BrushOverlay({ scales, width, height, range, onBrush }: Props) {
  const ref = useRef<SVGGElement>(null);

  const rangeRef = useRef(range);
  useEffect(() => {
    rangeRef.current = range;
  }, [range]);

  useEffect(() => {
    if (!ref.current) return;
    const group = select(ref.current);
    renderBrushOverlay(group, {
      ...scales,
      width,
      height,
      range: rangeRef.current,
      onBrush,
    });
    return () => {
      group.on('.brush', null);
    };
  }, [scales, width, height, onBrush]);

  return <g ref={ref} className="brush-overlay" />;
}
