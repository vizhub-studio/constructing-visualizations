import {useEffect,useMemo,useRef,useState} from 'react';
import {csv,json} from 'd3-fetch';
import {rollup} from 'd3-array';
import {geoAlbersUsa,geoPath} from 'd3-geo';
import {scaleLinear,scaleBand,scaleSequential} from 'd3-scale';
import {axisBottom,axisLeft} from 'd3-axis';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {orientCounties,countyId,type Counties,type CountyFeature} from './geo';
interface Storm {begin_date:string;state:string;event_type:string}
const month=(d:Storm)=>Number(d.begin_date.slice(5,7)),state=(d:Storm)=>d.state.trim().toUpperCase();
const months=Array.from({length:12},(_,i)=>i+1);
export function CoordinatedMapTimeHistogram(){
 const [data,setData]=useState<{storms:Storm[];geo:Counties;states:Map<string,string>}|null>(null),[error,setError]=useState(''),[selection,setSelection]=useState<number|null>(null);
 useEffect(()=>{let active=true;Promise.all([csv<Storm>(import.meta.env.BASE_URL+'datasets/noaa-storm-events/noaa_storm_events_2024.csv',r=>r as unknown as Storm),json<Counties>(import.meta.env.BASE_URL+'datasets/us-county-geometry/geojson-counties-fips.json'),csv(import.meta.env.BASE_URL+'datasets/acs-5yr-county/acs_5yr_county.csv')]).then(([storms,geo,acs])=>{if(active&&geo)setData({storms,geo:orientCounties(geo),states:new Map(acs.map(r=>[String(r.GEOID??'').padStart(5,'0').slice(0,2),String(r.state??'').trim().toUpperCase()]))});}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions(),map=useRef<SVGGElement>(null),bars=useRef<SVGGElement>(null),axis=useRef<SVGGElement>(null),yAxis=useRef<SVGGElement>(null);
 const model=useMemo(()=>{if(!data)return null;const valid=data.storms.filter(d=>d.begin_date.startsWith('2024-')&&months.includes(month(d)));const counts=rollup(valid,d=>d.length,month),stateCounts=rollup(valid.filter(d=>selection===null||month(d)===selection),d=>d.length,state);const maxState=Math.max(1,...rollup(valid,d=>d.length,state).values());return {counts,stateCounts,maxState,total:valid.length,selected:selection===null?valid.length:counts.get(selection)??0};},[data,selection]);
 const mapHeight=height*.62;
 useEffect(()=>{if(!data||!model||!map.current||!bars.current||!axis.current||!yAxis.current||width<180||height<240)return;
 const projection=geoAlbersUsa().fitExtent([[8,8],[width-8,mapHeight-8]],data.geo),path=geoPath(projection);
 const color=scaleSequential((t:number)=>'hsl(210,70%,'+(95-60*t)+'%)').domain([0,model.maxState]);
 const paths=select(map.current).selectAll<SVGPathElement,CountyFeature>('path').data(data.geo.features,countyId).join('path').attr('d',f=>path(f)).attr('stroke','white').attr('stroke-width',.15).attr('fill',f=>{const name=data.states.get(countyId(f).slice(0,2));return name?color(model.stateCounts.get(name)??0):'#ccc';});
 paths.selectAll('title').data(f=>{const name=data.states.get(countyId(f).slice(0,2));return [name?name+': '+(model.stateCounts.get(name)??0)+' reports':'Unmatched state'];}).join('title').text(d=>d);
 const x=scaleBand<number>().domain(months).range([45,width-12]).padding(.12),y=scaleLinear().domain([0,Math.max(1,...model.counts.values())]).nice().range([height-32,mapHeight+15]);
 select(bars.current).selectAll<SVGRectElement,number>('rect').data(months).join('rect').attr('x',m=>x(m)??0).attr('width',x.bandwidth()).attr('y',m=>y(model.counts.get(m)??0)).attr('height',m=>y(0)-y(model.counts.get(m)??0)).attr('fill',m=>selection===null||selection===m?'#4c78a8':'#cbd5e1').attr('tabindex',0).attr('role','button').attr('aria-label',m=>'Month '+m+', '+(model.counts.get(m)??0)+' reports').on('click',(_,m)=>setSelection(old=>old===m?null:m)).on('keydown',(e:KeyboardEvent,m)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelection(old=>old===m?null:m);}});
 select(axis.current).call(axisBottom(x).tickFormat(m=>String(m)));select(yAxis.current).call(axisLeft(y).ticks(3));
 },[data,model,width,height,mapHeight,selection]);
 return <main className="flex flex-col w-full h-full"><header className="p-2 flex gap-2"><span>NOAA 2024 storm reports by state — {model?.selected??0} / {model?.total??0}</span><button onClick={()=>setSelection(null)}>All months</button></header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="State storm report map and selectable monthly histogram"><g ref={map}/><g ref={bars}/><g ref={axis} transform={'translate(0,'+(height-32)+')'}/><g ref={yAxis} transform="translate(45,0)"/></svg>{error&&<p>{error}</p>}</div><p className="text-xs p-2">Choose a month. Counties are shaded by their state’s report count, not county counts; no county/zone geocoding. Color scale fixed to full-year maximum. Historical boundaries; unmatched states gray.</p></main>;
}
