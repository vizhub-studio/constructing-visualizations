import {
  margin,
  titleFontSize,
  axisLabelFontSize,
  xAxisLabelOffset,
  yAxisLabelOffset,
} from './config';

export function HistogramLabels({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  const plotCenterX = (margin.left + width - margin.right) / 2;
  const plotCenterY = (margin.top + height - margin.bottom) / 2;
  return (
    <g className="labels">
      <text className="title" x={width / 2} y={margin.top / 2}
        textAnchor="middle" fontSize={titleFontSize}>
        Palmer Penguins
      </text>
      <text className="x-axis-label" x={plotCenterX}
        y={height - margin.bottom + xAxisLabelOffset}
        textAnchor="middle" fontSize={axisLabelFontSize}>
        Body Mass (g)
      </text>
      <text className="y-axis-label"
        transform={
          'translate(' + (margin.left - yAxisLabelOffset) + ', ' +
          plotCenterY + ') rotate(-90)'
        }
        textAnchor="middle" fontSize={axisLabelFontSize}>
        Count
      </text>
    </g>
  );
}
