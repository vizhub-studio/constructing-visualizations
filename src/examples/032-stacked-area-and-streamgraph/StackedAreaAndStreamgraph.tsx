import {useEffect,useMemo,useRef,useState} from 'react';
import {group} from 'd3-array';
import {axisBottom,axisLeft} from 'd3-axis';
import {scaleLinear,scaleOrdinal} from 'd3-scale';
import {select} from 'd3-selection';
import {area,stack,stackOffsetNone,stackOffsetSilhouette} from 'd3-shape';
import {csv} from 'd3-fetch';
import {useDimensions} from './useDimensions';
interface Activity {minute_of_day:number;tier_code:string;tier_label:string;share:number}
interface Row {minute:number;values:Map<string,number>}
const minute=(r:Activity)=>r.minute_of_day,key=(r:Activity)=>r.tier_code;
export function StackedAreaAndStreamgraph(){
 const [data,setData]=useState<Activity[]|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;csv<Activity>(import.meta.env.BASE_URL+'datasets/atus/atus_streamgraph.csv',r=>({...r,tier_code:r.tier_code,tier_label:r.tier_label,minute_of_day:Number(r.minute_of_day),share:r.share?.trim()?Number(r.share):NaN})).then(rows=>{if(active)setData(rows);}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions(),[stream,setStream]=useState(false);
 const marks=useRef<SVGGElement>(null),xAxis=useRef<SVGGElement>(null),yAxis=useRef<SVGGElement>(null);
 const model=useMemo(()=>{if(!data)return null;const keys=[...new Set(data.map(key))].sort();const rows:Row[]=[...group(data,minute)].sort((a,b)=>a[0]-b[0]).map(([minute,records])=>({minute,values:new Map(records.filter(r=>Number.isFinite(r.share)).map(r=>[key(r),r.share]))}));return {keys,rows,labels:new Map(data.map(r=>[key(r),r.tier_label]))};},[data]);
 useEffect(()=>{if(!model||!marks.current||!xAxis.current||!yAxis.current||width<160||height<160)return;
 const layers=stack<Row>().keys(model.keys).value((r,k)=>r.values.get(k)??0).offset(stream?stackOffsetSilhouette:stackOffsetNone)(model.rows);
 const low=Math.min(...layers.flatMap(layer=>layer.map(p=>p[0]))),high=Math.max(...layers.flatMap(layer=>layer.map(p=>p[1])));
 if(!Number.isFinite(low)||!Number.isFinite(high)||low===high)return;
 const x=scaleLinear().domain([0,1439]).range([52,width-15]),y=scaleLinear().domain([low,high]).range([height-40,18]);
 const color=scaleOrdinal<string,string>().domain(model.keys).range(model.keys.map((_,i)=>'hsl('+Math.round(i*360/model.keys.length)+',48%,48%)'));
 const generator=area<(typeof layers)[number][number]>().x(p=>x(p.data.minute)).y0(p=>y(p[0])).y1(p=>y(p[1]));
 const paths=select(marks.current).selectAll<SVGPathElement,(typeof layers)[number]>('path').data(layers,d=>d.key).join('path').attr('d',d=>generator(d)).attr('fill',d=>color(d.key));
 paths.selectAll('title').data(d=>[model.labels.get(d.key)??d.key]).join('title').text(d=>d);
 select(xAxis.current).call(axisBottom(x).tickValues([0,360,720,1080,1439]).tickFormat(n=>Math.floor(Number(n)/60)+':'+String(Number(n)%60).padStart(2,'0')));
 select(yAxis.current).call(axisLeft(y).ticks(4).tickFormat(n=>stream?'':Math.round(Number(n)*100)+'%'));
 },[model,stream,width,height]);
 return <main className="flex flex-col w-full h-full"><header className="p-2">American Time Use Survey, 2024 — weighted activity shares <label><input type="checkbox" checked={stream} onChange={e=>setStream(e.target.checked)}/> Streamgraph</label></header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Activity composition over a day"><g ref={marks}/><g ref={xAxis} transform={'translate(0,'+(height-40)+')'}/><g ref={yAxis} transform="translate(52,0)"/></svg>{error&&<p>{error}</p>}</div><p className="text-xs p-2">Hover a band for its activity. The streamgraph offset changes position, not thickness.</p></main>;
}
