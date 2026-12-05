import { useEffect, useMemo, useRef, useState } from 'react';
import { group, max, min } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleLinear, scaleOrdinal } from 'd3-scale';
import { select } from 'd3-selection';
import { area, stack, stackOffsetNone, stackOffsetSilhouette, type Series } from 'd3-shape';
import { useActivityDataset } from './useActivityDataset';
import { useDimensions } from './useDimensions';

const tableau10 = ['#4e79a7', '#f28e2c', '#e15759', '#76b7b2', '#59a14f', '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ab'];

interface Minute { minute: number; shares: Map<string, number> }
const margin = { top: 60, right: 20, bottom: 60, left: 85 };
const { left, right, top, bottom } = margin;
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;

function renderAreas(layer: SVGGElement, layers: Series<Minute, string>[], x: (v: number) => number,
  y: (v: number) => number, color: (key: string) => string, labels: Map<string, string>) {
  const band = area<Series<Minute, string>[number]>()
    .x(point => x(point.data.minute)).y0(point => y(point[0])).y1(point => y(point[1]));
  const paths = select(layer).selectAll<SVGPathElement, Series<Minute, string>>('path')
    .data(layers, series => series.key).join('path').attr('d', band).attr('fill', series => color(series.key));
  paths.selectAll('title').data(series => [labels.get(series.key) ?? series.key]).join('title').text(label => label);
}

export function StackedAreaAndStreamgraph() {
  const { data, error } = useActivityDataset();
  const [stream, setStream] = useState(false);
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null), xAxis = useRef<SVGGElement>(null), yAxis = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    const labels = new Map(data.map(row => [row.tier_code, row.tier_label]));
    const keys = [...labels.keys()].sort();
    const color = scaleOrdinal<string, string>().domain(keys).range(keys.map((_, i) => tableau10[i] ?? `hsl(${(i * 137.508) % 360},48%,48%)`));
    const minutes = [...group(data, row => row.minute_of_day)].sort(([a], [b]) => a - b)
      .map(([minute, rows]) => ({ minute, shares: new Map(rows.map(row => [row.tier_code, row.share])) }));
    return { keys, labels, minutes, color };
  }, [data]);
  const layers = useMemo(() => model && stack<Minute>().keys(model.keys)
    // The exporter emits only observed tiers within each validated minute.
    .value((row, key) => row.shares.get(key) ?? 0)
    .offset(stream ? stackOffsetSilhouette : stackOffsetNone)(model.minutes), [model, stream]);
  const scales = useMemo(() => {
    if (!layers || width <= left + right || height <= top + bottom) return null;
    const low = min(layers, layer => min(layer, p => p[0]));
    const high = max(layers, layer => max(layer, p => p[1]));
    if (low === undefined || high === undefined) return null;
    return { x: scaleLinear().domain([0,1439]).range([left, width-right]),
      y: scaleLinear().domain([low, high]).range([height-bottom, top]) };
  }, [layers, width, height]);
  useEffect(() => {
    if (!model || !layers || !scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderAreas(marks.current, layers, scales.x, scales.y, model.color, model.labels);
    select(xAxis.current).call(axisBottom(scales.x).tickValues([0,360,720,1080,1439])
      .tickFormat(n => Math.floor(Number(n)/60) + ':' + String(Number(n)%60).padStart(2,'0')));
    if (stream) select(yAxis.current).selectAll('*').remove();
    else select(yAxis.current).call(axisLeft(scales.y).ticks(4, '.0%'));
  }, [model, layers, scales, stream]);
  const plotCenterX = left + (width - left - right) / 2;
  const plotCenterY = top + (height - top - bottom) / 2;
  return <main className="w-full h-full flex flex-col">
    <header className="p-2 flex flex-wrap gap-3">
      <label><input type="checkbox" checked={stream} onChange={event => setStream(event.target.checked)} /> Streamgraph</label>
    </header>
    <div ref={ref} className="relative flex-1 min-h-0">
      {error ? <p role="alert">{error}</p> : !model ? <p>Loading activity shares…</p> :
      <svg className="absolute inset-0 w-full h-full" role="img" aria-label="Weighted activity shares over a day">
        <g ref={marks} className="marks" />
        <g className="axes">
          <g ref={xAxis} className="x-axis" transform={`translate(0,${height - bottom})`} />
          <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
        </g>
        <g className="labels">
          <text className="title" x={width / 2} y={top / 2} textAnchor="middle" fontSize={titleFontSize}>American Time Use Survey, 2024</text>
          <text className="x-axis-label" x={plotCenterX} y={height - bottom + xAxisLabelOffset} textAnchor="middle" fontSize={axisLabelFontSize}>Time of day</text>
          <text className="y-axis-label" transform={`translate(${left - yAxisLabelOffset},${plotCenterY}) rotate(-90)`} textAnchor="middle" fontSize={axisLabelFontSize}>{stream ? 'Share (band thickness)' : 'Weighted share (%)'}</text>
        </g>
      </svg>}
    </div>
    <details className="p-2 max-h-32 overflow-auto"><summary>Activity legend</summary>
      <ul className="flex flex-wrap gap-x-3">{model?.keys.map(key => <li key={key}><span aria-hidden="true" style={{color:model.color(key)}}>■ </span>{model.labels.get(key)}</li>)}</ul>
    </details>
  </main>;
}
