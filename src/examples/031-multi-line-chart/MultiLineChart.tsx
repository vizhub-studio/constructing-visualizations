import {useEffect,useMemo,useRef,useState} from 'react';
import {extent} from 'd3-array';
import {axisBottom,axisLeft} from 'd3-axis';
import {scaleLinear,scaleUtc} from 'd3-scale';
import {select} from 'd3-selection';
import {line} from 'd3-shape';
import {csv} from 'd3-fetch';
import {useDimensions} from './useDimensions';
interface MacroRow {date:string;fed_funds_rate:number;unemployment_rate:number;treasury_10y:number}
const number=(s:string|undefined)=>s?.trim()?Number(s):NaN;
const date=(r:MacroRow)=>new Date(r.date+'T00:00:00Z');
const series=[{label:'Federal funds rate',value:(r:MacroRow)=>r.fed_funds_rate,color:'#4c78a8'},{label:'10-year Treasury rate',value:(r:MacroRow)=>r.treasury_10y,color:'#e17c24'}];
export function MultiLineChart(){
 const [data,setData]=useState<MacroRow[]|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;csv<MacroRow>(import.meta.env.BASE_URL+'datasets/fred-macro/fred_macro.csv',r=>({...r,date:r.date,fed_funds_rate:number(r.fed_funds_rate),unemployment_rate:number(r.unemployment_rate),treasury_10y:number(r.treasury_10y)})).then(rows=>{if(active)setData(rows);}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions();
 const marks=useRef<SVGGElement>(null),xAxis=useRef<SVGGElement>(null),yAxis=useRef<SVGGElement>(null),legend=useRef<SVGGElement>(null);
 const rows=useMemo(()=>data?.filter(r=>Number.isFinite(+date(r))).slice().sort((a,b)=>+date(a)-+date(b))??null,[data]);
 useEffect(()=>{if(!rows?.length||!marks.current||!xAxis.current||!yAxis.current||!legend.current||width<160||height<160)return;
 const [a,b]=extent(rows,date);if(!a||!b)return;
 const values=series.flatMap(s=>rows.map(s.value)).filter(Number.isFinite);if(!values.length)return;
 const x=scaleUtc().domain([a,b]).range([55,width-18]),y=scaleLinear().domain([Math.min(0,...values),Math.max(...values)]).nice().range([height-42,62]);
 select(marks.current).selectAll<SVGPathElement,typeof series[number]>('path').data(series).join('path').attr('fill','none').attr('stroke',s=>s.color).attr('stroke-width',2).attr('d',s=>line<MacroRow>().defined(r=>Number.isFinite(s.value(r))).x(r=>x(date(r))).y(r=>y(s.value(r)))(rows));
 select(xAxis.current).call(axisBottom(x).ticks(5));select(yAxis.current).call(axisLeft(y).ticks(5).tickFormat(v=>String(v)+'%'));
 select(legend.current).selectAll<SVGTextElement,typeof series[number]>('text').data(series).join('text').attr('x',(_,i)=>55+i*(width-70)/series.length).attr('y',44).attr('font-size',12).attr('fill',s=>s.color).text(s=>s.label);
 },[rows,width,height]);
 return <div ref={ref} className="relative w-full h-full"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Multi-Line Chart of monthly US rates from FRED"><text x={width/2} y={22} textAnchor="middle">US monthly rates (FRED)</text><g ref={legend}/><g ref={marks}/><g ref={xAxis} transform={'translate(0,'+(height-42)+')'}/><g ref={yAxis} transform="translate(55,0)"/></svg>{error&&<p>{error}</p>}</div>;
}
