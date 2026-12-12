import type { Model } from './model.ts';
import type { Scales } from './scales.ts';
import { margin } from './scales.ts';
const { left, right } = margin;

export function Legend({
  width,
  model,
  scales,
}: {
  width: number;
  model: Model | null;
  scales: Scales | null;
}) {
  return model?.religionKeys.map((key, i) => {
    const x = left + ((i % 4) * (width - left - right)) / 4;
    const y = 48 + Math.floor(i / 4) * 18;
    return (
      <g key={key} transform={`translate(${x},${y})`}>
        <rect width={10} height={10} fill={scales?.color(key)} />
        <text x={14} y={10} fontSize={10}>
          {key}
        </text>
      </g>
    );
  });
}
