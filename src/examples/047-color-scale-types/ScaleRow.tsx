import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderSwatches, type Swatch } from './renderSwatches';

export function ScaleRow({
  name,
  colors,
  labels,
}: {
  name: string;
  colors: Swatch[];
  labels: string[];
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current)
      renderSwatches(select(ref.current), { colors, width: 560 });
  }, [colors]);
  return (
    <section>
      <h2 className="font-mono text-sm">{name}</h2>
      <svg
        viewBox="0 0 560 38"
        className="w-full"
        role="img"
        aria-label={name + ': ' + labels.join(', ')}
      >
        <g ref={ref} />
        {labels.map((label, i) => {
          const ordinal = name === 'scaleOrdinal';
          const x = ordinal
            ? ((i + 0.5) * 560) / labels.length
            : (i * 560) / Math.max(1, labels.length - 1);
          return (
            <text
              key={i}
              x={x}
              y={34}
              fontSize={12}
              textAnchor={
                ordinal || (i > 0 && i < labels.length - 1)
                  ? 'middle'
                  : i === 0 ? 'start' : 'end'
              }
            >
              {label}
            </text>
          );
        })}
      </svg>
    </section>
  );
}
