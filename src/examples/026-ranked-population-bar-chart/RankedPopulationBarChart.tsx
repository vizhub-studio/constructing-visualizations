import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { usePopulationDataset, type Population } from './usePopulationDataset';
import { useDimensions } from './useDimensions';

const year = 2024;
const top = 40, bottom = 50, right = 20;
const population = (row: Population) => row.total_population;
const country = (row: Population) => row.iso_code;

function renderBars(layer: SVGGElement, rows: Population[], x: (v: number) => number, y: ReturnType<typeof scaleBand<string>>) {
  select(layer).selectAll<SVGRectElement, Population>('rect')
    .data(rows, country).join('rect')
    .attr('x', x(0)).attr('y', row => y(country(row))!)
    .attr('height', y.bandwidth()).attr('width', row => x(population(row)) - x(0))
    .attr('fill', 'black');
}

export function RankedPopulationBarChart() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const left = Math.min(170, width * 0.42);
  const rows = useMemo(() => {
    if (!data) return null;
    const countries = new Set(data.hierarchy.filter(row => row.level === '4').map(row => row.iso_alpha3));
    return data.population.filter(row => row.year === year && countries.has(country(row)) && Number.isFinite(population(row)) && population(row) > 0)
      .sort((a, b) => population(b) - population(a) || country(a).localeCompare(country(b))).slice(0, 10);
  }, [data]);
  const scales = useMemo(() => {
    if (!rows?.length || width <= left + right || height <= top + bottom) return null;
    return {
      x: scaleLinear().domain([0, population(rows[0])]).nice().range([left, width - right]),
      y: scaleBand<string>().domain(rows.map(country)).range([top, height - bottom]).padding(0.15),
    };
  }, [rows, width, height, left]);
  useEffect(() => {
    if (!rows || !scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, rows, scales.x, scales.y);
    select(xAxis.current).call(axisBottom(scales.x).ticks(4, '~s'));
    const names = new Map(rows.map(row => [country(row), row.location]));
    select(yAxis.current).call(axisLeft(scales.y).tickFormat(code => names.get(code) ?? code));
  }, [rows, scales]);
  return <div ref={ref} className="relative w-full h-full">
    {error ? <p role="alert">{error}</p> : !rows ? <p>Loading population…</p> : !rows.length ? <p>No matching country records</p> :
      <svg width={width} height={height} role="img" aria-label="Top ten countries by population in 2024">
        <text x={width / 2} y={22} fontSize={20} textAnchor="middle">Population, 2024 (World Bank WDI)</text>
        <text x={(left + width - right) / 2} y={height - 5} textAnchor="middle" fontSize={14}>Population</text>
        <text transform={`translate(14,${(top + height - bottom) / 2}) rotate(-90)`} textAnchor="middle" fontSize={14}>Country</text>
        <g ref={marks} /><g ref={xAxis} transform={`translate(0,${height - bottom})`} />
        <g ref={yAxis} transform={`translate(${left},0)`} />
      </svg>}
  </div>;
}
