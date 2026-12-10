import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { Model } from './model';
import { makeScales, margin } from './scales';
import { renderBars } from './renderBars';
import { Labels } from './Labels';
const { left, right, top, bottom } = margin;

interface Props {
  model: Model;
  width: number;
  height: number;
}

export function GroupedBarPlot({ model, width, height }: Props) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const scales = useMemo(() =>
    width > left + right && height > top + bottom
      ? makeScales(model, width, height) : null,
    [model, width, height],
  );
  useEffect(() => {
    if (!scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, model, scales);
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '~s'));
  }, [model, scales]);
  if (!scales) return null;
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
      <Labels {...{ width, height, model, scales }} />
    </>
  );
}
