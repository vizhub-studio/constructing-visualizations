import { schemeTableau10 } from 'd3-scale-chromatic';
import { useEffect, useMemo, useRef } from 'react';
import { rollup } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear, scaleOrdinal } from 'd3-scale';
import { stack, stackOffsetExpand } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useReligionDataset, type ReligionRow } from './useReligionDataset';

const margin = { left: 85, right: 20, top: 100, bottom: 60 };
const { left, right, top, bottom } = margin;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;
const country = (row: ReligionRow) => row.iso3;
const religion = (row: ReligionRow) => row.religion;

function religionPopulations(data: ReligionRow[]) {
  const totals = rollup(data, (rows) => rows[0].population, country);
  const countries = [...totals.keys()]
    .sort((a, b) => totals.get(b)! - totals.get(a)! || a.localeCompare(b))
    .slice(0, 10);
  const religionKeys = [...new Set(data.map(religion))].sort();
  const counts = rollup(
    data,
    (rows) => (rows[0].population * rows[0].share) / 100,
    country,
    religion,
  );
  const layers = stack<string>()
    .keys(religionKeys)
    .value((group, key) => counts.get(group)?.get(key) ?? 0)
    .offset(stackOffsetExpand)(countries);
  const bars = layers.flatMap((layer) =>
    layer.map((point) => ({
      group: point.data,
      key: layer.key,
      low: point[0],
      high: point[1],
    })),
  );
  return { countries, religionKeys, bars };
}

type Model = ReturnType<typeof religionPopulations>;

function makeScales(model: Model, width: number, height: number) {
  const x = scaleBand<string>()
    .domain(model.countries)
    .range([left, width - right])
    .padding(0.2);
  const y = scaleLinear()
    .domain([0, 1])
    .nice()
    .range([height - bottom, top]);
  const color = scaleOrdinal<string, string>()
    .domain(model.religionKeys)
    .range(schemeTableau10);
  return { x, y, color };
}

function renderBars(
  layer: SVGGElement,
  model: Model,
  scales: ReturnType<typeof makeScales>,
) {
  const { x, y, color } = scales;
  select(layer)
    .selectAll<SVGRectElement, Model['bars'][number]>('rect')
    .data(model.bars, (bar) => bar.group + ':' + bar.key)
    .join('rect')
    .attr('x', (bar) => x(bar.group)!)
    .attr('width', x.bandwidth())
    .attr('y', (bar) => y(bar.high))
    .attr('height', (bar) => y(bar.low) - y(bar.high))
    .attr('fill', (bar) => color(bar.key));
}

export function NormalizedStackedBarChart() {
  const { data, error } = useReligionDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  const scales = useMemo(
    () =>
      model?.bars.length && width > left + right && height > top + bottom
        ? makeScales(model, width, height)
        : null,
    [model, width, height],
  );
  useEffect(() => {
    if (!scales || !model || !marks.current || !xAxis.current || !yAxis.current)
      return;
    renderBars(marks.current, model, scales);
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '.0%'));
  }, [model, scales]);

  const plotCenterX = left + (width - left - right) / 2;
  const plotCenterY = top + (height - top - bottom) / 2;
  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : data === null ? (
        <p>Loading religion data…</p>
      ) : !data.length ? (
        <p>No religion records</p>
      ) : (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Normalized stacked bar chart of religious composition in 2020"
        >
          <g ref={marks} className="marks" />
          <g className="axes">
            <g
              ref={xAxis}
              className="x-axis"
              transform={`translate(0,${height - bottom})`}
            />
            <g
              ref={yAxis}
              className="y-axis"
              transform={`translate(${left},0)`}
            />
          </g>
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
            {model?.religionKeys.map((key, i) => (
              <g
                key={key}
                transform={`translate(${left + ((i % 4) * (width - left - right)) / 4},${48 + Math.floor(i / 4) * 18})`}
              >
                <rect width={10} height={10} fill={scales?.color(key)} />
                <text x={14} y={10} fontSize={10}>
                  {key}
                </text>
              </g>
            ))}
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
              transform={`translate(${left - yAxisLabelOffset},${plotCenterY}) rotate(-90)`}
              textAnchor="middle"
              fontSize={axisLabelFontSize}
            >
              Share of represented population (%)
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
