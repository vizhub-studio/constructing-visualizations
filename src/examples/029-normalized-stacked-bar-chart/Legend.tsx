import type { Model } from './model.ts';
import { margin, type makeScales } from './scales.ts';

export function Legend({
  keys,
  color,
  width,
}: {
  keys: Model['religionKeys'];
  color: ReturnType<typeof makeScales>['color'];
  width: number;
}) {
  const { left, right } = margin;
  const columnWidth = (width - left - right) / 4;
  return (
    <g className="legend">
      {keys.map((key, index) => {
        const x = left + (index % 4) * columnWidth;
        const y = 48 + Math.floor(index / 4) * 18;
        return (
          <g key={key} transform={`translate(${x},${y})`}>
            <rect width={10} height={10} fill={color(key)} />
            <text x={14} y={10} fontSize={10}>
              {key}
            </text>
          </g>
        );
      })}
    </g>
  );
}
