import { useEffect, useMemo, useRef, useState } from 'react';
import { extent } from 'd3-array';
import { scaleLinear, scalePoint, scaleOrdinal } from 'd3-scale';
import { axisLeft } from 'd3-axis';
import { brushY, brushSelection, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { line } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset, type PenguinRow } from './usePenguinsDataset';

const fields=[{label:'Bill length (mm)',value:(d:PenguinRow)=>d.bill_length_mm},{label:'Bill depth (mm)',value:(d:PenguinRow)=>d.bill_depth_mm},{label:'Flipper length (mm)',value:(d:PenguinRow)=>d.flipper_length_mm},{label:'Body mass (g)',value:(d:PenguinRow)=>d.body_mass_g}];

function fieldDomains(data: PenguinRow[]) {
  return fields.map(field => {
    const [low, high] = extent(data, row => Number.isFinite(field.value(row)) ? field.value(row) : undefined);
    return low === undefined || high === undefined ? null : [low, high] as [number, number];
  });
}

type Interval = [number, number];
type Filters = Record<string, Interval>;
interface AxisBrush {
  label: string;
  layer: SVGGElement;
  behavior: BrushBehavior<unknown>;
  y: ReturnType<typeof scaleLinear<number>>;
}
function renderLines(layer: SVGGElement, data: PenguinRow[], selected: Set<PenguinRow>,
  path: (row: PenguinRow) => string | null, color: (key: string) => string) {
  select(layer).selectAll<SVGPathElement, PenguinRow>('path').data(data).join('path').attr('d', path).attr('fill','none')
    .attr('stroke', row => selected.has(row) ? color(row.species) : '#ddd')
    .attr('stroke-opacity', row => selected.has(row) ? 0.65 : 0.18);
}

export function ParallelCoordinatesWithBrushing() {
  const data = usePenguinsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null), axes = useRef<SVGGElement>(null);
  const brushes = useRef<AxisBrush[]>([]);
  const [filters, setFilters] = useState<Filters>({});
  const model = useMemo(() => data && ({
    domains: fieldDomains(data),
    complete: data.filter(row => fields.every(field => Number.isFinite(field.value(row)))),
    color: scaleOrdinal<string,string>().domain([...new Set(data.map(row => row.species))].sort()).range(['#4c78a8','#f58518','#54a24b']),
  }), [data]);
  const selected = useMemo(() => model && new Set(model.complete.filter(row => fields.every(field => {
    const range = filters[field.label];
    return !range || (field.value(row) >= range[0] && field.value(row) <= range[1]);
  }))), [model, filters]);
  const scales = useMemo(() => {
    if (!model || width < 220 || height < 150) return null;
    const x = scalePoint<string>().domain(fields.map(f => f.label)).range([55, width-55]);
    const ys = model.domains.map(domain => domain && scaleLinear().domain(domain).nice().range([height-30,40]));
    return { x, ys };
  }, [model, width, height]);
  useEffect(() => {
    if (!scales || !axes.current) return;
    const groups = select(axes.current).selectAll<SVGGElement, typeof fields[number]>('g.axis')
      .data(fields, f => f.label).join('g').attr('class','axis').attr('transform', f => `translate(${scales.x(f.label)},0)`);
    const installed: AxisBrush[] = [];
    groups.each(function(field, i) {
      const g = select(this), y = scales.ys[i];
      g.selectAll('text.label').data([field]).join('text').attr('class','label').attr('y',20)
        .attr('text-anchor','middle').attr('font-size',10).text(f => f.label);
      if (!y) return;
      g.selectAll<SVGGElement, unknown>('g.ticks').data([null]).join('g').attr('class','ticks').call(axisLeft(y).ticks(5));
      const behavior = brushY<unknown>().extent([[-12,40],[12,height-30]])
        .on('end', (event: D3BrushEvent<unknown>) => {
          if (!event.sourceEvent) return;
          const pixels = event.selection as Interval | null;
          setFilters(previous => {
            const next = { ...previous };
            if (pixels) next[field.label] = [y.invert(pixels[1]), y.invert(pixels[0])];
            else delete next[field.label];
            return next;
          });
        });
      const layer = g.selectAll<SVGGElement, unknown>('g.brush').data<unknown>([null]).join('g').attr('class','brush').call(behavior).node();
      if (layer) installed.push({ label: field.label, layer, behavior, y });
    });
    brushes.current = installed;
    return () => {
      for (const brush of installed) select(brush.layer).on('.brush', null);
      brushes.current = [];
    };
  }, [scales, height]);
  useEffect(() => {
    for (const { label, layer, behavior, y } of brushes.current) {
      const range = filters[label];
      const next: Interval | null = range ? [y(range[1]), y(range[0])] : null;
      const current = brushSelection(layer) as Interval | null;
      if (!current && !next) continue;
      if (current && next && current.every((v,i) => Math.abs(v-next[i]) < 0.001)) continue;
      select<SVGGElement, unknown>(layer).call(behavior.move, next);
    }
  }, [scales, filters]);
  useEffect(() => {
    if (!marks.current || !data || !scales || !model || !selected) return;
    const path = line<[number,number]>().defined(point => Number.isFinite(point[1]));
    renderLines(marks.current, data, selected, row => path(fields.map((field,i) =>
      [scales.x(field.label)!, scales.ys[i]?.(field.value(row)) ?? NaN] as [number,number])), model.color);
  }, [data, model, scales, selected]);
  return <main className="flex flex-col w-full h-full">
    <header className="p-2 flex gap-2"><span>{data && selected ? `${selected.size} / ${data.length} complete matching rows` : 'Loading penguins…'}</span>
      <button onClick={() => setFilters({})}>Clear filters</button></header>
    <div ref={ref} className="relative flex-1 min-h-0"><svg width={width} height={height} role="img" aria-label="Parallel coordinates with independent axis brushes">
      {scales && <><g ref={marks} /><g ref={axes} /></>}
    </svg></div>
  </main>;
}
