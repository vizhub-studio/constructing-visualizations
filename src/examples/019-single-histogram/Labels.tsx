import { ChartTitle } from './ChartTitle';
import {
  axisLabelFontSize,
  margin,
  xAxisLabelOffset,
  yAxisLabel,
  yAxisLabelOffset,
} from './config';

export interface LabelsProps {
  width: number;
  height: number;
  xLabel: string;
}

export function Labels({ width, height, xLabel }: LabelsProps) {
  const plotCenterX = margin.left + (width - margin.left - margin.right) / 2;
  const plotCenterY = margin.top + (height - margin.top - margin.bottom) / 2;
  const yLabelX = margin.left - yAxisLabelOffset;

  return (
    <g className="labels">
      <ChartTitle width={width} />
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - margin.bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        {xLabel}
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${yLabelX}, ${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        {yAxisLabel}
      </text>
    </g>
  );
}
