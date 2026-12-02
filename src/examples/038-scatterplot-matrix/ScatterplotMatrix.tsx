import { useEffect, useMemo, useRef } from 'react';
import { extent } from 'd3-array';
import { scaleLinear, scaleOrdinal } from 'd3-scale';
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

const gap = 10;
interface Cell { x: typeof fields[number]; y: typeof fields[number]; i: number; j: number; points: PenguinRow[] }

function renderCells(layer: SVGGElement, cells: Cell[], size: number,
  scales: (ReturnType<typeof scaleLinear<number>> | null)[], color: (key: string) => string) {
 const group=select(layer).selectAll<SVGGElement,Cell>('g.cell').data(cells,d=>d.i+':'+d.j).join('g').attr('class','cell').attr('transform',d=>'translate('+d.i*size+','+d.j*size+')');
 group.each(function(cell){
  const g=select(this);
  g.selectAll('rect').data([cell]).join('rect').attr('x',gap).attr('y',gap).attr('width',size-2*gap).attr('height',size-2*gap).attr('fill','none').attr('stroke','#ddd');
  g.selectAll<SVGTextElement,typeof cell>('text').data(cell.i===cell.j?[cell]:[]).join('text').attr('x',size/2).attr('y',size/2).attr('text-anchor','middle').attr('font-size',Math.max(8,Math.min(12,size/12))).text(d=>d.x.label);
  g.selectAll<SVGCircleElement,PenguinRow>('circle').data(cell.points).join('circle').attr('cx',d=>scales[cell.i]!(cell.x.value(d))).attr('cy',d=>size-scales[cell.j]!(cell.y.value(d))).attr('r',2).attr('fill',d=>color(d.species)).attr('opacity',.55);
 });
}

export function ScatterplotMatrix() {
  const data = usePenguinsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const size = Math.min(width, height) / fields.length;
  const model = useMemo(() => {
    if (!data) return null;
    const domains = fieldDomains(data);
    const cells = fields.flatMap((y,j) => fields.map((x,i) => ({
      x, y, i, j, points: i === j ? [] : data.filter(row => Number.isFinite(x.value(row)) && Number.isFinite(y.value(row))),
    })));
    const color = scaleOrdinal<string,string>().domain([...new Set(data.map(row => row.species))].sort())
      .range(['#4c78a8','#f58518','#54a24b']);
    return { domains, cells, color };
  }, [data]);
  const scales = useMemo(() => model?.domains.map(domain =>
    domain ? scaleLinear().domain(domain).range([gap, size-gap]) : null) ?? null, [model, size]);
  useEffect(() => {
    if (model && scales && layer.current && size > 2*gap) renderCells(layer.current, model.cells, size, scales, model.color);
  }, [model, scales, size]);
  return <main className="flex flex-col w-full h-full"><header className="p-2">Penguins scatterplot matrix — columns are X, rows are Y</header>
    <div ref={ref} className="relative flex-1 min-h-0">
      <svg width={width} height={height} role="img" aria-label="Four-by-four scatterplot matrix of penguin measurements"><g ref={layer} /></svg>
    </div>
  </main>;
}
