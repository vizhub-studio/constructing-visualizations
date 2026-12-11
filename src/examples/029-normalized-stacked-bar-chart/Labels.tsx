import { margin } from './scales.ts';
const { left, right, top, bottom } = margin;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;

export function Labels({ width, height }: { width: number; height: number }) {
  const plotCenterX = (left + width - right) / 2;
  const plotCenterY = (top + height - bottom) / 2;
  const labelX = left - yAxisLabelOffset;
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
        transform={`translate(${labelX},${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Share of represented population (%)
      </text>
    </g>
  );
}
