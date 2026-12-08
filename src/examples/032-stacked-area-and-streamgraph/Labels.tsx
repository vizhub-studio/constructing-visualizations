import { margin } from './scales';
const { left, right, top, bottom } = margin;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;


export function Labels({ width, height, stream }: {
  width: number;
  height: number;
  stream: boolean;
}) {
  const plotCenterX = left + (width - left - right) / 2;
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
          American Time Use Survey, 2024
        </text>
        <text
          className="x-axis-label"
          x={plotCenterX}
          y={height - bottom + xAxisLabelOffset}
          textAnchor="middle"
          fontSize={axisLabelFontSize}
        >
          Time of day
        </text>
        <text
          className="y-axis-label"
          transform={`translate(${left - yAxisLabelOffset},${plotCenterY}) rotate(-90)`}
          textAnchor="middle"
          fontSize={axisLabelFontSize}
        >
          {stream ? 'Share (band thickness)' : 'Weighted share (%)'}
        </text>
    </g>
  );
}
