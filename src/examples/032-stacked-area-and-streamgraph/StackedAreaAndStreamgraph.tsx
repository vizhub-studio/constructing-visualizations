import { useEffect, useMemo, useRef, useState } from 'react';
import { group, max, min } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleLinear, scaleOrdinal } from 'd3-scale';
import { select } from 'd3-selection';
import { area, stack, stackOffsetNone, stackOffsetSilhouette, type Series } from 'd3-shape';
import { useActivityDataset } from './useActivityDataset';
import { useDimensions } from './useDimensions';

interface Minute { minute: number; shares: Map<string, number> }
const left = 64, right = 22, top = 16, bottom = 46;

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
    const color = scaleOrdinal<string, string>().domain(keys).range(keys.map((_, i) => `hsl(${i * 360 / keys.length},48%,48%)`));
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
    select(yAxis.current).call(axisLeft(scales.y).ticks(stream ? 0 : 4, '.0%'));
  }, [model, layers, scales, stream]);
  return <main className="w-full h-full flex flex-col">
    <header className="p-2 flex flex-wrap gap-3">American Time Use Survey, 2024
      <label><input type="checkbox" checked={stream} onChange={event => setStream(event.target.checked)} /> Streamgraph</label>
    </header>
    <div ref={ref} className="relative flex-1 min-h-0">
      {error ? <p role="alert">{error}</p> : !model ? <p>Loading activity shares…</p> :
      <svg width={width} height={height} role="img" aria-label="Weighted activity shares over a day">
        <text x={(left + width - right) / 2} y={height - 5} textAnchor="middle" fontSize={14}>Time of day</text>
        <text transform={`translate(14,${(top + height - bottom) / 2}) rotate(-90)`} textAnchor="middle" fontSize={14}>{stream ? 'Share (band thickness)' : 'Weighted share (%)'}</text>
        <g ref={marks} /><g ref={xAxis} transform={`translate(0,${height-bottom})`} /><g ref={yAxis} transform={`translate(${left},0)`} />
      </svg>}
    </div>
    <details className="p-2 max-h-32 overflow-auto"><summary>Activity legend</summary>
      <ul className="flex flex-wrap gap-x-3">{model?.keys.map(key => <li key={key}><span aria-hidden="true" style={{color:model.color(key)}}>■ </span>{model.labels.get(key)}</li>)}</ul>
    </details>
  </main>;
}
