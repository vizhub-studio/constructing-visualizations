import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { usePopulationDataset, type Population } from './usePopulationDataset';
import { useDimensions } from './useDimensions';

const year = 2024;
const title = 'Population, 2024 (World Bank WDI)';
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 150;
const top = 64,
  bottom = 65,
  right = 20;
const population = (row: Population) => row.total_population;
const country = (row: Population) => row.iso_code;

function renderBars(
  layer: SVGGElement,
  rows: Population[],
  x: (v: number) => number,
  y: ReturnType<typeof scaleBand<string>>,
) {
  select(layer)
    .selectAll<SVGRectElement, Population>('rect')
    .data(rows, country)
    .join('rect')
    .attr('x', x(0))
    .attr('y', (row) => y(country(row))!)
    .attr('height', y.bandwidth())
    .attr('width', (row) => x(population(row)) - x(0))
    .attr('fill', 'black');
}

export function RankedPopulationBarChart() {
  const { data, error } = usePopulationDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const left = Math.min(264, width * 0.48);
  const margin = { top, bottom, right, left };
  const plotCenterX = margin.left + (width - margin.left - margin.right) / 2;
  const plotCenterY = margin.top + (height - margin.top - margin.bottom) / 2;
  const rows = useMemo(() => {
    if (!data) return null;
    const countries = new Set(
      data.hierarchy
        .filter((row) => row.level === '4')
        .map((row) => row.iso_alpha3),
    );
    return data.population
      .filter(
        (row) =>
          row.year === year &&
          countries.has(country(row)) &&
          Number.isFinite(population(row)) &&
          population(row) > 0,
      )
      .sort(
        (a, b) =>
          population(b) - population(a) || country(a).localeCompare(country(b)),
      )
      .slice(0, 10);
  }, [data]);
  const scales = useMemo(() => {
    if (!rows?.length || width <= left + right || height <= top + bottom)
      return null;
    return {
      x: scaleLinear()
        .domain([0, population(rows[0])])
        .nice()
        .range([left, width - right]),
      y: scaleBand<string>()
        .domain(rows.map(country))
        .range([top, height - bottom])
        .padding(0.15),
    };
  }, [rows, width, height, left]);
  useEffect(() => {
    if (!rows || !scales || !marks.current || !xAxis.current || !yAxis.current)
      return;
    renderBars(marks.current, rows, scales.x, scales.y);
    select(xAxis.current).call(axisBottom(scales.x).ticks(4, '~s'));
    const names = new Map(rows.map((row) => [country(row), row.location]));
    select(yAxis.current).call(
      axisLeft(scales.y).tickFormat((code) => names.get(code) ?? code),
    );
  }, [rows, scales]);
  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : !rows ? (
        <p>Loading population…</p>
      ) : !rows.length ? (
        <p>No matching country records</p>
      ) : (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Top ten countries by population in 2024"
        >
          <g ref={marks} className="marks" />
          <g className="axes">
            <g
              ref={xAxis}
              className="x-axis"
              transform={`translate(0,${height - margin.bottom})`}
            />
            <g
              ref={yAxis}
              className="y-axis"
              transform={`translate(${margin.left},0)`}
            />
          </g>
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
              transform={`translate(${Math.max(14, margin.left - yAxisLabelOffset)},${plotCenterY}) rotate(-90)`}
              textAnchor="middle"
              fontSize={axisLabelFontSize}
            >
              Country
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
