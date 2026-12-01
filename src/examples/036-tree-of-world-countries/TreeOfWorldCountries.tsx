import {useEffect,useMemo,useRef,useState} from 'react';
import {csv} from 'd3-fetch';
import {stratify,tree as layoutTree,type HierarchyPointNode,type HierarchyPointLink} from 'd3-hierarchy';
import {linkRadial} from 'd3-shape';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
interface Row {name:string;m49_code:string;parent_m49:string;level:string;iso_alpha3:string}
export function TreeOfWorldCountries(){
 const [data,setData]=useState<Row[]|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;csv<Row>(import.meta.env.BASE_URL+'datasets/un-m49/un_m49_hierarchy.csv',r=>r as unknown as Row).then(rows=>{if(active)setData(rows);}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions(),layer=useRef<SVGGElement>(null);
 const model=useMemo(()=>{if(!data)return null;try{return {root:stratify<Row>().id(r=>r.m49_code).parentId(r=>r.parent_m49||null)(data),error:''};}catch(e){return {root:null,error:String(e)};}},[data]);
 useEffect(()=>{if(!model?.root||!layer.current||width<150||height<150)return;
 const root=layoutTree<Row>().size([2*Math.PI,Math.max(1,Math.min(width,height)/2-35)])(model.root.copy());
 const group=select(layer.current).attr('transform','translate('+width/2+','+height/2+')');
 const links=linkRadial<HierarchyPointLink<Row>,HierarchyPointNode<Row>>().angle(d=>d.x).radius(d=>d.y);
 group.selectAll<SVGPathElement,HierarchyPointLink<Row>>('path').data(root.links()).join('path').attr('d',links).attr('fill','none').attr('stroke','#aab4bd');
 const nodes=group.selectAll<SVGCircleElement,HierarchyPointNode<Row>>('circle').data(root.descendants(),d=>d.data.m49_code).join('circle').attr('cx',d=>Math.sin(d.x)*d.y).attr('cy',d=>-Math.cos(d.x)*d.y).attr('r',d=>d.children?3.5:1.7).attr('fill',d=>d.children?'#355d7a':'#789eb4');
 nodes.selectAll('title').data(d=>[d.ancestors().reverse().map(n=>n.data.name).join(' / ')]).join('title').text(d=>d);
 group.selectAll<SVGTextElement,HierarchyPointNode<Row>>('text').data(root.descendants().filter(d=>d.depth<=1)).join('text').attr('x',d=>Math.sin(d.x)*d.y).attr('y',d=>-Math.cos(d.x)*d.y-6).attr('font-size',10).attr('text-anchor','middle').text(d=>d.data.name);
 },[model,width,height]);
 return <main className="flex flex-col w-full h-full"><header className="p-2">World geographic hierarchy (M49-style codes); hover a node for its ancestry</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Radial world country hierarchy"><g ref={layer}/></svg>{(error||model?.error)&&<p>{error||model?.error}</p>}</div></main>;
}
