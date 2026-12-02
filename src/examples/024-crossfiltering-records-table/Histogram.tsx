import { useEffect, useMemo, useRef } from 'react';
import { bin, extent } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { brushX, brushSelection, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { renderMarks, type HistogramBin } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';

export type Interval = [number, number];
const margin = { top: 28, right: 12, bottom: 44, left: 54 };
const targetBinCount = 20;

interface Props {
  data: PenguinRow[];
  filteredData: PenguinRow[];
  value: (row: PenguinRow) => number;
  label: string;
  interval: Interval | null;
  onInterval: (range: Interval | null) => void;
}

export function Histogram({ data, filteredData, value, label, interval, onInterval }: Props) {
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const brushLayer = useRef<SVGGElement>(null);
  const onIntervalRef = useRef(onInterval);
  useEffect(() => { onIntervalRef.current = onInterval; }, [onInterval]);
  const behaviorRef = useRef<BrushBehavior<unknown> | null>(null);
  const plot = useMemo(() => {
    const validData = data.filter(d => Number.isFinite(value(d)));
    const [min, max] = extent(validData, value);
    if (min === undefined || max === undefined || width <= margin.left + margin.right || height <= margin.top + margin.bottom) return null;
    const x = scaleLinear().domain([min, max]).nice().range([margin.left, width - margin.right]);
    const domain = x.domain() as [number, number];
    const generator = bin<PenguinRow, number>().value(value).domain(domain).thresholds(x.ticks(targetBinCount));
    const baseline = generator(validData) as HistogramBin[];
    const y = scaleLinear().domain([0, Math.max(1, ...baseline.map(b => b.length))]).nice().range([height - margin.bottom, margin.top]);
    return { x, y, baseline, generator };
  }, [data, value, width, height]);
  const selected = useMemo(() => plot ? plot.generator(filteredData.filter(d => Number.isFinite(value(d)))) as HistogramBin[] : null, [plot, filteredData, value]);

  useEffect(() => {
    if (!plot || !selected || !marks.current || !xAxis.current || !yAxis.current) return;
    renderMarks(select(marks.current), { ...plot, selected });
    select(xAxis.current).call(axisBottom(plot.x).ticks(5));
    select(yAxis.current).call(axisLeft(plot.y).ticks(4));
  }, [plot, selected]);

  // Install the brush once per plot size, reading the latest callback from a
  // ref so re-renders with new selected records do not rebuild the behavior.
  useEffect(() => {
    if (!plot || !brushLayer.current) return;
    const layer=select(brushLayer.current);
    const behavior=brushX<unknown>()
      .extent([[margin.left, margin.top], [width-margin.right, height-margin.bottom]])
      .on('brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        const pixels=event.selection as Interval|null;
        onIntervalRef.current(pixels?[plot.x.invert(pixels[0]),plot.x.invert(pixels[1])]:null);
      });
    behaviorRef.current=behavior;
    layer.call(behavior);
    return () => { layer.on('.brush', null); behaviorRef.current=null; };
  }, [plot, width, height]);
  // Move the overlay only when a resize or external state update changes it.
  useEffect(() => {
    const behavior=behaviorRef.current;
    if (!behavior || !plot || !brushLayer.current) return;
    const layer=select(brushLayer.current);
    const current=brushSelection(brushLayer.current) as Interval|null;
    const next=interval?interval.map(plot.x) as Interval:null;
    if (current===null&&next===null) return;
    if (current&&next&&current.every((v,i)=>Math.abs(v-next[i])<0.001)) return;
    layer.call(behavior.move,next);
  }, [plot, interval]);

  return <div ref={ref} className="relative w-full h-full min-h-[180px]">
    <svg className="absolute inset-0 w-full h-full" role="img" aria-label={label + ' histogram'}>
      <text x={(margin.left + width - margin.right) / 2} y={height - 5} fontSize={14} textAnchor="middle">{label}</text>
      <text transform={`translate(14,${(height + margin.top - margin.bottom) / 2}) rotate(-90)`} fontSize={14} textAnchor="middle">Count</text>
      <g ref={marks} /><g ref={xAxis} transform={'translate(0,'+(height-margin.bottom)+')'} />
      <g ref={yAxis} transform={'translate('+margin.left+',0)'} /><g ref={brushLayer} />
    </svg>
  </div>;
}
