import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { makeScales } from './makeScales';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useLanguageCensusDataset } from './useLanguageCensusDataset';
import {
  census,
  languageLabel,
  population,
  selectRankedLanguages,
} from './languageCensus';

import { title, bottom, left, formatCount } from './config';
import { renderBars } from './renderBars';
import { Labels } from './Labels';

export function RankedLanguagesByCensusPopulation() {
  const { data, error } = useLanguageCensusDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const ranked = useMemo(
    () => (data ? selectRankedLanguages(data) : null),
    [data],
  );
  const scales = useMemo(
    () => makeScales(ranked?.languages, width, height),
    [ranked, width, height],
  );
  useEffect(() => {
    if (
      !ranked ||
      !scales ||
      !marks.current ||
      !xAxis.current ||
      !yAxis.current
    )
      return;
    renderBars(select(marks.current), ranked.languages, scales.x, scales.y);
    select(xAxis.current).call(axisBottom(scales.x).ticks(5, '~s'));
    select(yAxis.current).call(axisLeft(scales.y).tickFormat(languageLabel));
  }, [ranked, scales]);
  if (error) return <p role="alert">{error}</p>;
  const total = ranked?.total ?? null;
  const provenance = total ?? ranked?.languages[0] ?? null;
  const problems = ranked
    ? [
        ...ranked.repeated.map((name) => `Repeated observations for ${name}`),
        ...ranked.missing.map(
          (name) => `Missing count for ${name} (not drawn as zero)`,
        ),
      ]
    : [];
  return (
    <div ref={ref} className="relative w-full h-full">
      {!ranked ? (
        <p>Loading language census…</p>
      ) : !ranked.languages.length ? (
        <p>No matching census records</p>
      ) : scales ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={title + ', ranked bars'}
        >
          <desc>
            {total && Number.isFinite(population(total))
              ? `Census total: ${formatCount(population(total))} persons (not a bar).`
              : 'Census total not reported.'}
            {provenance &&
              ` Source: UNSD Demographic Statistics Database, table 27 · ` +
                `${census.area} area, ${census.sex} · ${provenance.recordType} · ` +
                `${provenance.reliability} · published ${provenance.sourceYear}`}
          </desc>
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
          <Labels {...{ width, height }} />
        </svg>
      ) : null}
      {problems.length > 0 && (
        <p role="alert" className="absolute top-0 left-2 text-xs">
          {problems.join('; ')}
        </p>
      )}
    </div>
  );
}
