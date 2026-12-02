import {useEffect,useMemo,useRef} from 'react';
import {rollup} from 'd3-array';
import {hierarchy,treemap,type HierarchyRectangularNode} from 'd3-hierarchy';
import {scaleOrdinal} from 'd3-scale';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {usePenguinsDataset, type PenguinRow} from './usePenguinsDataset';
interface Node {name:string;value?:number;children?:Node[]}
const island = (row: PenguinRow) => row.island;
const species = (row: PenguinRow) => row.species;
const count = (node: Node) => node.value ?? 0;

function renderCells(layer: SVGGElement, root: HierarchyRectangularNode<Node>, color: (key: string) => string) {
 const group=select(layer);
 const cells=group.selectAll<SVGRectElement,HierarchyRectangularNode<Node>>('rect').data(root.leaves()).join('rect').attr('x',d=>d.x0).attr('y',d=>d.y0).attr('width',d=>d.x1-d.x0).attr('height',d=>d.y1-d.y0).attr('fill',d=>color(d.data.name));
 cells.selectAll('title').data(d=>[d.parent?.data.name+' / '+d.data.name+': '+d.value]).join('title').text(d=>d);
 group.selectAll<SVGTextElement,HierarchyRectangularNode<Node>>('text.island').data(root.children??[]).join('text').attr('class','island').attr('x',d=>d.x0+4).attr('y',d=>d.y0+14).attr('font-size',12).text(d=>d.data.name);
 group.selectAll<SVGTextElement,HierarchyRectangularNode<Node>>('text.leaf').data(root.leaves().filter(d=>d.x1-d.x0>65&&d.y1-d.y0>20)).join('text').attr('class','leaf').attr('x',d=>d.x0+4).attr('y',d=>d.y0+14).attr('font-size',11).attr('fill','white').text(d=>d.data.name+' '+d.value);
}

export function Treemap(){
 const data=usePenguinsDataset(),{ref,dimensions:{width,height}}=useDimensions(),layer=useRef<SVGGElement>(null);
 const model=useMemo(()=>data?{name:'Penguins',children:[...rollup(data,r=>r.length,island,species)].map(([name,species])=>({name,children:[...species].map(([name,value])=>({name,value}))}))}:null,[data]);
 const root = useMemo(() => {
   if (!model?.children.length || width < 100 || height < 100) return null;
   return treemap<Node>().size([width,height]).paddingOuter(4).paddingTop(20).paddingInner(2)(
     hierarchy<Node>(model).sum(count).sort((a,b) => (b.value ?? 0) - (a.value ?? 0))
   );
 }, [model, width, height]);
 const color = useMemo(() => scaleOrdinal<string,string>()
   .domain([...new Set(data?.map(species))].sort()).range(['#4c78a8','#f58518','#54a24b']), [data]);
 useEffect(() => {
   if (root && layer.current) renderCells(layer.current, root, color);
 }, [root, color]);
 return <main className="flex flex-col w-full h-full"><header className="p-2">Penguins by island and species — area encodes count</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Hierarchical penguin counts treemap"><g ref={layer}/></svg></div></main>;
}
