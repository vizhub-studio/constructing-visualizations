import { useEffect, useRef } from 'react';
import { renderBars } from './renderBars';
import type { Model } from './model';
import type { makeScales } from './scales';

export function Marks({ model, scales }: {
  model: Model;
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(ref.current, model, scales);
  }, [model, scales]);
  return <g ref={ref} className="marks" />;
}
