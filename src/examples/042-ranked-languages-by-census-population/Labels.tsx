import {
  title, titleFontSize, axisLabelFontSize, xAxisLabelOffset,
  top, bottom, right, left,
} from './config.ts';

export function Labels({ width, height }: { width: number; height: number }) {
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
        x={left + (width - left - right) / 2}
        y={height - bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Population (persons)
      </text>
      <text
        className="y-axis-label"
        transform={
            `translate(18,${(top + height - bottom) / 2}) rotate(-90)`
          }
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Language
      </text>
    </g>
  );
}
