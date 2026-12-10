import { useEffect, useMemo, useRef, useState } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleOrdinal } from 'd3-scale';
import { makeScales } from './makeScales';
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

import { margin, palette } from './config';
import { Labels } from './Labels';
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
  const scales = useMemo(
    () => makeScales(model, cells, measure, width, height),
    [model, cells, measure, width, height],
  );
  useEffect(() => {
    if (!cells || !scales || !marks.current || !xAxis.current || !yAxis.current)
      return;
    renderBars(
      select(marks.current),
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
      <Controls
        {...{ groupingKey, setGroupingKey, measure, setMeasure, grouping, color }}
      />
      <div ref={ref} className="relative flex-1 min-h-0">
        {!model ? (
          <p>Loading language census…</p>
        ) : scales ? (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label={title}
          >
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
            <Labels {...{ title, width, height, measure }} />
            <desc>
              Totals are never drawn as bars. Shares use the same-group census
              total.
              {provenance &&
                ` Source: UNSD Demographic Statistics Database, table 27 · ` +
                  `${provenance.recordType} · ${provenance.reliability} · published ${provenance.sourceYear}`}
            </desc>
          </svg>
        ) : null}
        {problems.length > 0 && (
          <p role="alert" className="absolute top-0 left-2 text-xs">
            {problems.join('; ')}
          </p>
        )}
      </div>
    </main>
  );
}
