import { populationMargin } from './margin.ts';

const title = 'Population, 2024 (World Bank WDI)';
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 150;
export function Labels({ width, height }: { width: number; height: number }) {
  const margin = populationMargin(width);
  const plotCenterX = (width + margin.left - margin.right) / 2;
  const plotCenterY = (height + margin.top - margin.bottom) / 2;
  const labelX = Math.max(14, margin.left - yAxisLabelOffset);
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={margin.top / 2}
        textAnchor="middle"
        fontSize={titleFontSize}
      >
        {title}
      </text>
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - margin.bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Population
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${labelX},${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Country
      </text>
    </g>
  );
}
