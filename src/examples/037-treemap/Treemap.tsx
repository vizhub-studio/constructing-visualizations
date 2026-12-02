import {useEffect,useMemo,useRef} from 'react';
import {rollup} from 'd3-array';
import {hierarchy,treemap,type HierarchyRectangularNode} from 'd3-hierarchy';
import {scaleOrdinal} from 'd3-scale';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {usePenguinsDataset} from './usePenguinsDataset';
interface Node {name:string;value?:number;children?:Node[]}
export function Treemap(){
 const data=usePenguinsDataset(),{ref,dimensions:{width,height}}=useDimensions(),layer=useRef<SVGGElement>(null);
 const model=useMemo(()=>data?{name:'Penguins',children:[...rollup(data,r=>r.length,r=>r.island,r=>r.species)].map(([name,species])=>({name,children:[...species].map(([name,value])=>({name,value}))}))}:null,[data]);
 useEffect(()=>{if(!model||!layer.current||width<100||height<100)return;
 const root=treemap<Node>().size([width,height]).paddingOuter(4).paddingTop(20).paddingInner(2)(hierarchy<Node>(model).sum(d=>d.value??0).sort((a,b)=>(b.value??0)-(a.value??0)));
 const color=scaleOrdinal<string,string>().range(['#4c78a8','#f58518','#54a24b']);
 const group=select(layer.current);
 const cells=group.selectAll<SVGRectElement,HierarchyRectangularNode<Node>>('rect').data(root.leaves()).join('rect').attr('x',d=>d.x0).attr('y',d=>d.y0).attr('width',d=>d.x1-d.x0).attr('height',d=>d.y1-d.y0).attr('fill',d=>color(d.data.name));
 cells.selectAll('title').data(d=>[d.parent?.data.name+' / '+d.data.name+': '+d.value]).join('title').text(d=>d);
 group.selectAll<SVGTextElement,HierarchyRectangularNode<Node>>('text.island').data(root.children??[]).join('text').attr('class','island').attr('x',d=>d.x0+4).attr('y',d=>d.y0+14).attr('font-size',12).text(d=>d.data.name);
 group.selectAll<SVGTextElement,HierarchyRectangularNode<Node>>('text.leaf').data(root.leaves().filter(d=>d.x1-d.x0>65&&d.y1-d.y0>20)).join('text').attr('class','leaf').attr('x',d=>d.x0+4).attr('y',d=>d.y0+14).attr('font-size',11).attr('fill','white').text(d=>d.data.name+' '+d.value);
 },[model,width,height]);
 return <main className="flex flex-col w-full h-full"><header className="p-2">Penguins by island and species — area encodes count</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Hierarchical penguin counts treemap"><g ref={layer}/></svg></div></main>;
}
