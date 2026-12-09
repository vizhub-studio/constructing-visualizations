import type { Model } from './model';
import { margin, type makeScales } from './scales';
const { left, right, top, bottom } = margin;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;

export function Labels({
  width,
  height,
  model,
  scales,
}: {
  width: number;
  height: number;
  model: Model | null;
  scales: ReturnType<typeof makeScales> | null;
}) {
  const plotCenterX = left + (width - left - right) / 2;
  const plotCenterY = top + (height - top - bottom) / 2;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={30}
        textAnchor="middle"
        fontSize={titleFontSize}
      >
        Religious composition, 2020 (Pew)
      </text>
      {model?.religionKeys.map((key, i) => (
        <g
          key={key}
          transform={`translate(${left + ((i % 4) * (width - left - right)) / 4},${48 + Math.floor(i / 4) * 18})`}
        >
          <rect width={10} height={10} fill={scales?.color(key)} />
          <text x={14} y={10} fontSize={10}>
            {key}
          </text>
        </g>
      ))}
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Country (ISO3)
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${left - yAxisLabelOffset},${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Share of represented population (%)
      </text>
    </g>
  );
}
