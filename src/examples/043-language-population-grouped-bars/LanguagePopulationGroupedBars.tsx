import { useEffect, useMemo, useRef, useState } from 'react';
import { max } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import {
  scaleBand,
  scaleLinear,
  scaleOrdinal,
  type ScaleBand,
  type ScaleLinear,
} from 'd3-scale';
import { select } from 'd3-selection';
import { EncodingMenu } from './EncodingMenu';
import { useDimensions } from './useDimensions';
import { useLanguageCensusDataset } from './useLanguageCensusDataset';
import {
  census,
  groupedBars,
  groupings,
  languageLabel,
  measureValue,
  type GroupedCell,
  type GroupingKey,
  type Measure,
} from './groupedBars';

const margin = { top: 64, right: 20, bottom: 80, left: 80 };
const palette = ['#4c78a8', '#f58518'];
const axisLabelFontSize = 14;
const cellKey = (cell: GroupedCell) => cell.language + '|' + cell.group;

function renderBars(
  layer: SVGGElement,
  cells: GroupedCell[],
  measure: Measure,
  x0: ScaleBand<string>,
  x1: ScaleBand<string>,
  y: ScaleLinear<number, number>,
  color: (group: string) => string,
) {
  select(layer)
    .selectAll<SVGRectElement, GroupedCell>('rect')
    .data(cells, cellKey)
    .join('rect')
    .attr('data-key', cellKey)
    .attr('x', (cell) => x0(cell.language)! + x1(cell.group)!)
    .attr('width', x1.bandwidth())
    .attr('y', (cell) => y(measureValue(cell, measure)))
    .attr('height', (cell) => y(0) - y(measureValue(cell, measure)))
    .attr('fill', (cell) => color(cell.group));
}

export function LanguagePopulationGroupedBars() {
  const { data, error } = useLanguageCensusDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const [groupingKey, setGroupingKey] = useState<GroupingKey>('sex');
  const [measure, setMeasure] = useState<Measure>('count');
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const grouping =
    groupings.find((item) => item.key === groupingKey) ?? groupings[0];
  const model = useMemo(
    () => (data ? groupedBars(data, grouping) : null),
    [data, grouping],
  );
  const cells = useMemo(
    () =>
      model?.cells.filter((cell) =>
        Number.isFinite(measureValue(cell, measure)),
      ) ?? null,
    [model, measure],
  );
  const color = useMemo(
    () => scaleOrdinal<string, string>().domain(grouping.groups).range(palette),
    [grouping],
  );
  const scales = useMemo(() => {
    if (
      !model ||
      !cells?.length ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;
    const x0 = scaleBand<string>()
      .domain(model.languages)
      .range([margin.left, width - margin.right])
      .padding(0.2);
    const x1 = scaleBand<string>()
      .domain(model.groups)
      .range([0, x0.bandwidth()])
      .padding(0.05);
    const top = max(cells, (cell) => measureValue(cell, measure)) ?? 1;
    const y = scaleLinear()
      .domain([0, top])
      .nice()
      .range([height - margin.bottom, margin.top]);
    return { x0, x1, y };
  }, [model, cells, measure, width, height]);
  useEffect(() => {
    if (!cells || !scales || !marks.current || !xAxis.current || !yAxis.current)
      return;
    renderBars(
      marks.current,
      cells,
      measure,
      scales.x0,
      scales.x1,
      scales.y,
      color,
    );
    select(xAxis.current).call(axisBottom(scales.x0).tickFormat(languageLabel));
    select(yAxis.current).call(
      axisLeft(scales.y).ticks(5, measure === 'count' ? '~s' : '.0%'),
    );
  }, [cells, scales, measure, color]);

  if (error) return <p role="alert">{error}</p>;
  const title = `Population by language and ${grouping.label.toLowerCase()}, ${census.country} census ${census.year}`;
  const provenance = model?.provenance;
  const problems = model
    ? [
        ...model.repeated.map((item) => `Repeated observations: ${item}`),
        ...model.missing.map(
          (item) => `Missing count: ${item} (not drawn as zero)`,
        ),
      ]
    : [];
  return (
    <main className="flex flex-col w-full h-full">
      <header className="flex flex-wrap items-center gap-6 px-4 py-3 border-b border-gray-200">
        <EncodingMenu
          label="Group by"
          value={groupingKey}
          options={groupings}
          onChange={(key) => setGroupingKey(key as GroupingKey)}
        />
        <EncodingMenu
          label="Measure"
          value={measure}
          options={[
            { key: 'count', label: 'Counts' },
            { key: 'share', label: 'Shares of group total' },
          ]}
          onChange={(key) => setMeasure(key as Measure)}
        />
        <ul className="legend flex gap-3 ml-auto">
          {grouping.groups.map((group) => (
            <li key={group} className="flex items-center gap-1">
              <span
                className="inline-block w-3 h-3"
                style={{ background: color(group) }}
              />
              {group}
            </li>
          ))}
        </ul>
      </header>
      <div ref={ref} className="relative flex-1 min-h-0">
        {!model ? (
          <p>Loading language census…</p>
        ) : (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label={title}
          >
            <text
              className="title"
              x={width / 2}
              y={margin.top / 2}
              textAnchor="middle"
              fontSize={20}
            >
              {title}
            </text>
            <g ref={marks} className="marks" />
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
            <text
              className="y-axis-label"
              transform={`translate(20,${(height + margin.top - margin.bottom) / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={axisLabelFontSize}
            >
              {measure === 'count'
                ? 'Population (persons)'
                : 'Share of the group’s census total'}
            </text>
            <text
              className="x-axis-label"
              x={(margin.left + width - margin.right) / 2}
              y={height - margin.bottom + 40}
              textAnchor="middle"
              fontSize={axisLabelFontSize}
            >
              Language
            </text>
            <desc>
              Totals are never drawn as bars. Shares use the same-group census
              total.
              {provenance &&
                ` Source: UNSD Demographic Statistics Database, table 27 · ` +
                  `${provenance.recordType} · ${provenance.reliability} · published ${provenance.sourceYear}`}
            </desc>
          </svg>
        )}
        {problems.length > 0 && (
          <p role="alert" className="absolute top-0 left-2 text-xs">
            {problems.join('; ')}
          </p>
        )}
      </div>
    </main>
  );
}
