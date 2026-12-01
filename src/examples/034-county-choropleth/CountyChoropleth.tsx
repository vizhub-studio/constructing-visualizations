import {useEffect,useMemo,useRef,useState} from 'react';
import {geoAlbersUsa,geoPath} from 'd3-geo';
import {scaleSequential} from 'd3-scale';
import {csv,json} from 'd3-fetch';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {orientCounties,countyId,type Counties,type CountyFeature} from './geo';
interface CountyRow {GEOID:string;median_household_income:number}
const income=(r:CountyRow)=>r.median_household_income;
export function CountyChoropleth(){
 const [geo,setGeo]=useState<Counties|null>(null),[error,setError]=useState('');
 const [rows,setRows]=useState<CountyRow[]|null>(null);
 useEffect(()=>{let active=true;json<Counties>(import.meta.env.BASE_URL+'datasets/us-county-geometry/geojson-counties-fips.json').then(d=>{if(active&&d)setGeo(orientCounties(d));}).catch(e=>{if(active)setError(String(e));});
 csv<CountyRow>(import.meta.env.BASE_URL+'datasets/acs-5yr-county/acs_5yr_county.csv',r=>({...r,GEOID:r.GEOID,median_household_income:r.median_household_income?.trim()?Number(r.median_household_income):NaN})).then(d=>{if(active)setRows(d);}).catch(e=>{if(active)setError(String(e));});return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions(),marks=useRef<SVGGElement>(null);
 const lookup=useMemo(()=>rows?new Map(rows.filter(r=>Number.isFinite(income(r))&&income(r)>0).map(r=>[r.GEOID.padStart(5,'0'),income(r)])):null,[rows]);
 const matched=geo&&lookup?geo.features.filter(f=>lookup.has(countyId(f))).length:0;
 useEffect(()=>{if(!geo||!marks.current||width<140||height<100||!lookup)return;
 const projection=geoAlbersUsa().fitExtent([[8,8],[width-8,height-8]],geo),path=geoPath(projection);
 const color=scaleSequential((t:number)=>'hsl(212,60%,'+(94-65*t)+'%)').domain([25000,125000]).clamp(true);
 const paths=select(marks.current).selectAll<SVGPathElement,CountyFeature>('path').data(geo.features,countyId).join('path').attr('d',f=>path(f)).attr('stroke','#fff').attr('stroke-width',.25).attr('fill',f=>{const v=lookup.get(countyId(f));return v===undefined?'#ccc':color(v);});
 paths.selectAll('title').data(f=>[countyId(f)+': '+(lookup.has(countyId(f))?'$'+lookup.get(countyId(f))?.toLocaleString():'No matching income')]).join('title').text(d=>d);
 },[geo,width,height,lookup]);
 return <main className="flex flex-col w-full h-full"><header className="p-2 font-semibold">County median household income — ACS 2019–2023</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="County Choropleth"><g ref={marks}/></svg>{error&&<p>{error}</p>}</div><p className="text-xs p-2">Light $25k → dark $125k (clamped); gray = unmatched. {matched} / {geo?.features.length??0} features matched by FIPS. Boundary vintage unverified; not exact 2023 geography.</p></main>;
}
