import { useMemo, useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { country } from './rankCountries';
import { renderBars } from './renderBars';
import { makeScales } from './makeScales';
import { populationMargin } from './margin';
import { Labels } from './Labels';
import type { Population } from './parsePopulation';
interface Props {
  rows: Population[];
  width: number;
  height: number;
}

export function PopulationPlot({ rows, width, height }: Props) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const { left, bottom } = populationMargin(width);
  const scales = useMemo(
    () => makeScales(rows, width, height),
    [rows, width, height],
  );
  useEffect(() => {
    if (!scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, rows, scales.x, scales.y);
    select(xAxis.current).call(axisBottom(scales.x).ticks(4, '~s'));
    const names = new Map(rows.map((row) => [country(row), row.location]));
    select(yAxis.current).call(
      axisLeft(scales.y).tickFormat((code) => names.get(code) ?? code),
    );
  }, [rows, scales]);
  return (
    <>
      <g ref={marks} className="marks" />
      <g
        ref={xAxis}
        className="x-axis text-xs"
        transform={`translate(0,${height - bottom})`}
      />
      <g
        ref={yAxis}
        className="y-axis text-xs"
        transform={`translate(${left},0)`}
      />
      <Labels width={width} height={height} />
    </>
  );
}
