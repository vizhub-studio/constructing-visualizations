import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { languageLabel } from './census';
import { bottom, left } from './config';
import type { makeScales } from './makeScales';
import type { LanguageCensusRow } from './parseLanguageCensusRow';
import { renderBars } from './renderBars';
import { Labels } from './Labels';

export function RankedLanguagePlot({
  rows,
  scales,
  width,
  height,
}: {
  rows: LanguageCensusRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  width: number;
  height: number;
}) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(select(marks.current), rows, scales.x, scales.y);
    select(xAxis.current)
      .style('font-size', '12px')
      .call(axisBottom(scales.x).ticks(5, '~s'));
    select(yAxis.current)
      .style('font-size', '12px')
      .call(axisLeft(scales.y).tickFormat(languageLabel));
  }, [rows, scales]);
  return (
    <>
      <g ref={marks} className="marks" />
      <g className="axes">
        <g
          ref={xAxis}
          className="x-axis"
          transform={`translate(0,${height - bottom})`}
        />
        <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
      </g>
      <Labels {...{ width, height }} />
    </>
  );
}
