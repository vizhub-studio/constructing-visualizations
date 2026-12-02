import {useEffect,useRef} from 'react';
import {forceSimulation,forceLink,forceManyBody,forceCenter,forceCollide,type SimulationNodeDatum,type SimulationLinkDatum} from 'd3-force';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
interface Node extends SimulationNodeDatum {id:string}
interface Link extends SimulationLinkDatum<Node>{source:string|Node;target:string|Node}
const nodes=Array.from({length:10},(_,i)=>({id:String.fromCharCode(65+i)}));
const links=[['A','B'],['A','C'],['B','D'],['C','D'],['C','E'],['D','F'],['E','G'],['F','H'],['G','I'],['H','I'],['I','J']];
export function ForceDirectedNetwork(){
 const {ref,dimensions:{width,height}}=useDimensions(),layer=useRef<SVGGElement>(null);
 useEffect(()=>{if(!layer.current||width<100||height<100)return;
 const localNodes:Node[]=nodes.map(d=>({...d})),localLinks:Link[]=links.map(([source,target])=>({source,target}));
 const group=select(layer.current);
 const lines=group.selectAll<SVGLineElement,Link>('line').data(localLinks).join('line').attr('stroke','#999').attr('stroke-width',1.5);
 const circles=group.selectAll<SVGCircleElement,Node>('circle').data(localNodes,d=>d.id).join('circle').attr('r',15).attr('fill','#4c78a8');
 const labels=group.selectAll<SVGTextElement,Node>('text').data(localNodes,d=>d.id).join('text').attr('text-anchor','middle').attr('dy','.35em').attr('fill','white').text(d=>d.id);
 const simulation=forceSimulation(localNodes).force('link',forceLink<Node,Link>(localLinks).id(d=>d.id).distance(Math.min(width,height)/5)).force('charge',forceManyBody().strength(-150)).force('center',forceCenter(width/2,height/2)).force('collision',forceCollide(20)).on('tick',()=>{
 for(const n of localNodes){n.x=Math.max(20,Math.min(width-20,n.x??0));n.y=Math.max(20,Math.min(height-20,n.y??0));}
 lines.attr('x1',d=>(d.source as Node).x??0).attr('y1',d=>(d.source as Node).y??0).attr('x2',d=>(d.target as Node).x??0).attr('y2',d=>(d.target as Node).y??0);
 circles.attr('cx',d=>d.x??0).attr('cy',d=>d.y??0);labels.attr('x',d=>d.x??0).attr('y',d=>d.y??0);
 });
 return()=>{simulation.stop();};
 },[width,height]);
 return <div ref={ref} className="relative w-full h-full"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Synthetic ten-node force-directed network"><g ref={layer}/></svg></div>;
}
