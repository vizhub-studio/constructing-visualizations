import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import {
  scaleBand,
  scaleLinear,
  type ScaleBand,
  type ScaleLinear,
} from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useLanguageCensusDataset } from './useLanguageCensusDataset';
import {
  census,
  language,
  languageLabel,
  population,
  selectRankedLanguages,
  type LanguageCensusRow,
} from './languageCensus';

const title = `Population by language, ${census.country} census ${census.year}`;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const noteFontSize = 12;
const xAxisLabelOffset = 40;
const top = 60,
  bottom = 60,
  right = 72,
  left = 210;
const formatCount = (value: number) => value.toLocaleString('en-US');

function renderBars(
  layer: SVGGElement,
  rows: LanguageCensusRow[],
  x: ScaleLinear<number, number>,
  y: ScaleBand<string>,
) {
  const group = select(layer);
  group
    .selectAll<SVGRectElement, LanguageCensusRow>('rect')
    .data(rows, language)
    .join('rect')
    .attr('x', x(0))
    .attr('y', (row) => y(language(row))!)
    .attr('height', y.bandwidth())
    .attr('width', (row) => x(population(row)) - x(0))
    .attr('fill', 'black');
  group
    .selectAll<SVGTextElement, LanguageCensusRow>('text.value')
    .data(rows, language)
    .join('text')
    .attr('class', 'value')
    .attr('x', (row) => x(population(row)) + 6)
    .attr('y', (row) => y(language(row))! + y.bandwidth() / 2)
    .attr('dy', '0.35em')
    .attr('font-size', noteFontSize)
    .text((row) => formatCount(population(row)));
}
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
  const scales = useMemo(() => {
    const rows = ranked?.languages;
    if (!rows?.length || width <= left + right || height <= top + bottom)
      return null;
    return {
      x: scaleLinear()
        .domain([0, population(rows[0])])
        .nice()
        .range([left, width - right]),
      y: scaleBand<string>()
        .domain(rows.map(language))
        .range([top, height - bottom])
        .padding(0.2),
    };
  }, [ranked, width, height]);
  useEffect(() => {
    if (
      !ranked ||
      !scales ||
      !marks.current ||
      !xAxis.current ||
      !yAxis.current
    )
      return;
    renderBars(marks.current, ranked.languages, scales.x, scales.y);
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
      ) : (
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
              transform={`translate(18,${top + (height - top - bottom) / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={axisLabelFontSize}
            >
              Language
            </text>
          </g>
        </svg>
      )}
      {problems.length > 0 && (
        <p role="alert" className="absolute top-0 left-2 text-xs">
          {problems.join('; ')}
        </p>
      )}
    </div>
  );
}
