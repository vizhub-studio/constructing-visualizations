import { select } from 'd3-selection';
import { useEffect, useRef } from 'react';
import { renderBars } from './renderBars.ts';
import type { Model } from './model.ts';
import type { makeScales } from './scales.ts';

export function Marks({
  model,
  scales,
}: {
  model: Model;
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), model, scales);
  }, [model, scales]);
  return <g ref={ref} className="marks" />;
}
