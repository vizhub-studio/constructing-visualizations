import type { Model } from './model';
import { margin, type Scales } from './scales';
const { left, right, top, bottom } = margin;

export function Labels({
  width,
  height,
  model,
  scales,
}: {
  width: number;
  height: number;
  model: Model | null;
  scales: Scales | null;
}) {
  const centerX = left + (width - left - right) / 2;
  const centerY = top + (height - top - bottom) / 2;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={30}
        textAnchor="middle"
        fontSize={20}
      >
        Religious populations, 2020 (Pew)
      </text>
      {model?.religionKeys.map((key, i) => {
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
      })}
      <text
        className="x-axis-label"
        x={centerX}
        y={height - bottom + 40}
        textAnchor="middle"
        fontSize={14}
      >
        Country (ISO3)
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${left - 50},${centerY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={14}
      >
        Estimated population
      </text>
    </g>
  );
}
