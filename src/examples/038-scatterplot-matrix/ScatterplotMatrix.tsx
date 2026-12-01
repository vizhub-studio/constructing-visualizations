import {useEffect,useRef} from 'react';
import {extent} from 'd3-array';
import {scaleLinear,scaleOrdinal} from 'd3-scale';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {usePenguinsDataset,type PenguinRow} from './usePenguinsDataset';
const fields=[{label:'Bill length (mm)',value:(d:PenguinRow)=>d.bill_length_mm},{label:'Bill depth (mm)',value:(d:PenguinRow)=>d.bill_depth_mm},{label:'Flipper length (mm)',value:(d:PenguinRow)=>d.flipper_length_mm},{label:'Body mass (g)',value:(d:PenguinRow)=>d.body_mass_g}];
export function ScatterplotMatrix(){
 const data=usePenguinsDataset(),{ref,dimensions:{width,height}}=useDimensions(),layer=useRef<SVGGElement>(null);
 useEffect(()=>{if(!data||!layer.current||width<200||height<200)return;
 const size=Math.min(width,height)/fields.length,gap=10;
 const scales=fields.map(f=>{const [a,b]=extent(data.map(f.value).filter(Number.isFinite));return scaleLinear().domain([a??0,b??1]).range([gap,size-gap]);});
 const cells=fields.flatMap((y,j)=>fields.map((x,i)=>({x,y,i,j})));
 const color=scaleOrdinal<string,string>().range(['#4c78a8','#f58518','#54a24b']);
 const group=select(layer.current).selectAll<SVGGElement,typeof cells[number]>('g.cell').data(cells,d=>d.i+':'+d.j).join('g').attr('class','cell').attr('transform',d=>'translate('+d.i*size+','+d.j*size+')');
 group.each(function(cell){
  const g=select(this);
  g.selectAll('rect').data([cell]).join('rect').attr('x',gap).attr('y',gap).attr('width',size-2*gap).attr('height',size-2*gap).attr('fill','none').attr('stroke','#ddd');
  g.selectAll<SVGTextElement,typeof cell>('text').data(cell.i===cell.j?[cell]:[]).join('text').attr('x',size/2).attr('y',size/2).attr('text-anchor','middle').attr('font-size',Math.max(8,Math.min(12,size/12))).text(d=>d.x.label);
  g.selectAll<SVGCircleElement,PenguinRow>('circle').data(cell.i===cell.j?[]:data.filter(d=>Number.isFinite(cell.x.value(d))&&Number.isFinite(cell.y.value(d)))).join('circle').attr('cx',d=>scales[cell.i](cell.x.value(d))).attr('cy',d=>size-scales[cell.j](cell.y.value(d))).attr('r',2).attr('fill',d=>color(d.species)).attr('opacity',.55);
 });
 },[data,width,height]);
 return <main className="flex flex-col w-full h-full"><header className="p-2">Penguins scatterplot matrix — columns are X, rows are Y</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Four-by-four scatterplot matrix of penguin measurements"><g ref={layer}/></svg></div></main>;
}
