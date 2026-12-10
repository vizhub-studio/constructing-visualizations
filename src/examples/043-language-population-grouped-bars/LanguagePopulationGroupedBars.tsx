import { useEffect, useMemo, useRef, useState } from 'react';
import { max } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear, scaleOrdinal } from 'd3-scale';
import { select } from 'd3-selection';
import { Controls } from './Controls';
import { useDimensions } from './useDimensions';
import { useLanguageCensusDataset } from './useLanguageCensusDataset';
import {
  census,
  groupedBars,
  groupings,
  languageLabel,
  measureValue,
  type GroupingKey,
  type Measure,
} from './groupedBars';

import { margin, palette, axisLabelFontSize } from './config';
import { renderBars } from './renderBars';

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
      select(marks.current),      cells,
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
      <Controls
        {...{ groupingKey, setGroupingKey, measure, setMeasure, grouping, color }}
      />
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
