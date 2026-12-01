import {useMemo,useEffect,useRef,useState} from 'react';
import {axisBottom,axisLeft} from 'd3-axis';
import {scaleBand,scaleLinear} from 'd3-scale';
import {select} from 'd3-selection';
import {csv} from 'd3-fetch';
import {useDimensions} from './useDimensions';
interface PopulationRow {iso_code:string;location:string;year:number;total_population:number}
const year=2024, value=(r:PopulationRow)=>r.total_population, key=(r:PopulationRow)=>r.iso_code;
export function RankedPopulationBarChart(){
 const [data,setData]=useState<{population:PopulationRow[];countries:Set<string>}|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;Promise.all([csv<PopulationRow>(import.meta.env.BASE_URL+'datasets/un-wpp-2024/un_wpp_2024.csv',r=>({...r,iso_code:r.iso_code,location:r.location,year:Number(r.year),total_population:r.total_population?.trim()?Number(r.total_population):NaN})),csv(import.meta.env.BASE_URL+'datasets/un-m49/un_m49_hierarchy.csv')]).then(([population,countries])=>{if(active)setData({population,countries:new Set(countries.filter(r=>r.level==='4'&&r.iso_alpha3).map(r=>r.iso_alpha3))});}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions();
 const marks=useRef<SVGGElement>(null),xAxis=useRef<SVGGElement>(null),yAxis=useRef<SVGGElement>(null);
 const rows=useMemo(()=>data?.population.filter(r=>r.year===year&&data.countries.has(key(r))&&Number.isFinite(value(r))&&value(r)>0).sort((a,b)=>value(b)-value(a)||key(a).localeCompare(key(b))).slice(0,10)??null,[data]);
 const left=Math.min(150,width*.35),bottom=40,top=35,right=20;
 useEffect(()=>{if(!rows?.length||width<=left+right||height<=top+bottom||!marks.current||!xAxis.current||!yAxis.current)return;
 const x=scaleLinear().domain([0,Math.max(...rows.map(value))]).nice().range([left,width-right]);
 const y=scaleBand<string>().domain(rows.map(key)).range([top,height-bottom]).padding(.15);
 select(marks.current).selectAll<SVGRectElement,PopulationRow>('rect').data(rows,key).join('rect').attr('x',x(0)).attr('y',r=>y(key(r))??0).attr('height',y.bandwidth()).attr('width',r=>x(value(r))-x(0)).attr('fill','#477c9b');
 select(xAxis.current).call(axisBottom(x).ticks(4).tickFormat(n=>(Number(n)/1e6).toFixed(0)+'M'));
 select(yAxis.current).call(axisLeft(y).tickFormat(code=>rows.find(r=>key(r)===code)?.location??code));
 },[rows,width,height,left]);
 return <div ref={ref} className="relative w-full h-full"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Top 10 populations in 2024, World Bank WDI"><text x={width/2} y={20} textAnchor="middle">Population, 2024 (World Bank WDI)</text><g ref={marks}/><g ref={xAxis} transform={'translate(0,'+(height-bottom)+')'}/><g ref={yAxis} transform={'translate('+left+',0)'}/></svg>{error&&<p>{error}</p>}{rows?.length===0&&<p>No matching country records</p>}</div>;
}
