import {useEffect,useMemo,useRef} from 'react';
import {rollup} from 'd3-array';
import {axisBottom,axisLeft} from 'd3-axis';
import {scaleBand,scaleLinear,scaleOrdinal} from 'd3-scale';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {usePenguinsDataset} from './usePenguinsDataset';
interface Bar {group:string;key:string;y0:number;y1:number}
const island=(r:{island:string})=>r.island,species=(r:{species:string})=>r.species;
export function NormalizedStackedBarChart(){
 const data=usePenguinsDataset();const {ref,dimensions:{width,height}}=useDimensions();
 const marks=useRef<SVGGElement>(null),xAxis=useRef<SVGGElement>(null),yAxis=useRef<SVGGElement>(null),legend=useRef<SVGGElement>(null);
 const chart=useMemo(()=>{if(!data)return null;const groups=[...new Set(data.map(island))].sort(),keys=[...new Set(data.map(species))].sort();const counts=rollup(data,rows=>rows.length,island,species);const bars:Bar[]=[];
 for(const group of groups){let running=0;const total=keys.reduce((n,key)=>n+(counts.get(group)?.get(key)??0),0);for(const key of keys){const n=counts.get(group)?.get(key)??0;const v=total?n/total:0;bars.push({group,key,y0:running,y1:running+v});running+=v;}}
 return {groups,keys,bars};},[data]);
 useEffect(()=>{if(!chart||!marks.current||!xAxis.current||!yAxis.current||!legend.current||width<150||height<180)return;
 const {groups,keys,bars}=chart;const x=scaleBand<string>().domain(groups).range([55,width-16]).padding(.2);
 
 const y=scaleLinear().domain([0,1]).range([height-42,65]);
 const color=scaleOrdinal<string,string>().domain(keys).range(['#4c78a8','#f58518','#54a24b']);
 select(marks.current).selectAll<SVGRectElement,Bar>('rect').data(bars,b=>b.group+':'+b.key).join('rect').attr('x',b=>(x(b.group)??0)).attr('width',x.bandwidth()).attr('y',b=>y(b.y1)).attr('height',b=>y(b.y0)-y(b.y1)).attr('fill',b=>color(b.key));
 select(xAxis.current).call(axisBottom(x));select(yAxis.current).call(axisLeft(y).ticks(5).tickFormat(v=>Math.round(Number(v)*100)+'%'));
 select(legend.current).selectAll<SVGTextElement,string>('text').data(keys).join('text').attr('x',(_,i)=>55+i*Math.max(65,(width-70)/keys.length)).attr('y',47).attr('font-size',11).attr('fill',color).text(d=>d);
 },[chart,width,height]);
 return <div ref={ref} className="relative w-full h-full"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Normalized Stacked Bar Chart of penguin counts by island and species"><text x={width/2} y={22} textAnchor="middle">Normalized Stacked Bar Chart: penguins by island and species</text><g ref={legend}/><g ref={marks}/><g ref={xAxis} transform={'translate(0,'+(height-42)+')'}/><g ref={yAxis} transform="translate(55,0)"/></svg></div>;
}
