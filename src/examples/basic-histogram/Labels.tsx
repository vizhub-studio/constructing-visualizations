import {
  axisLabelFontSize,
  margin,
  titleFontSize,
  xAxisLabelOffset,
  yAxisLabelOffset,
} from './config';

interface Props {
  width: number;
  height: number;
}

export function Labels({ width, height }: Props) {
  const plotCenterX = margin.left + (width - margin.left - margin.right) / 2;
  const plotCenterY = margin.top + (height - margin.top - margin.bottom) / 2;
  const yLabelX = margin.left - yAxisLabelOffset;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={margin.top / 2}
        textAnchor="middle"
        fontSize={titleFontSize}
      >
        Palmer Penguins
      </text>
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - margin.bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Body Mass (g)
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${yLabelX}, ${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Count
      </text>
    </g>
  );
}
