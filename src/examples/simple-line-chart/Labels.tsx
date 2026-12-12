import { margin } from './scales';
const { left, right, top, bottom } = margin;
const title = 'US monthly unemployment rate (FRED)';
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;

export function Labels({ width, height }: { width: number; height: number }) {
  const plotCenterX = left + (width - left - right) / 2;
  const labelX = left - yAxisLabelOffset;
  const plotCenterY = top + (height - top - bottom) / 2;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={top / 2}
        textAnchor="middle"
        fontSize={titleFontSize}
      >
        {title}
      </text>
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Date
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${labelX},${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Unemployment Rate (%)
      </text>
    </g>
  );
}
