import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import type { Vision } from './matrices';

export function VisionPanel({
  vision,
  palette,
  redundant,
}: {
  vision: Vision;
  palette: string[];
  redundant: boolean;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current)
      renderMarks(select(ref.current), {
        vision,
        palette,
        redundant,
      });
  }, [vision, palette, redundant]);
  return (
    <figure className="border border-gray-300 rounded p-2">
      <figcaption>{vision}</figcaption>
      <svg
        viewBox="0 0 300 140"
        className="w-full"
        role="img"
        aria-label={vision + ' simulation of the same scatter plot'}
      >
        <path d="M20,10V120H290" fill="none" stroke="#888" />
        <g ref={ref} />
      </svg>
    </figure>
  );
}
