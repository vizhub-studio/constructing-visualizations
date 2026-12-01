import {useEffect,useMemo,useRef,useState} from 'react';
import {geoAlbersUsa,geoPath} from 'd3-geo';
import {json} from 'd3-fetch';
import {select} from 'd3-selection';
import {useDimensions} from './useDimensions';
import {orientCounties,countyId,type Counties,type CountyFeature} from './geo';

export function SimpleCountyMap(){
 const [geo,setGeo]=useState<Counties|null>(null),[error,setError]=useState('');
 
 useEffect(()=>{let active=true;json<Counties>(import.meta.env.BASE_URL+'datasets/us-county-geometry/geojson-counties-fips.json').then(d=>{if(active&&d)setGeo(orientCounties(d));}).catch(e=>{if(active)setError(String(e));});
 return()=>{active=false;};},[]);
 const {ref,dimensions:{width,height}}=useDimensions(),marks=useRef<SVGGElement>(null);
 const featureCount=useMemo(()=>geo?.features.length??0,[geo]);
 useEffect(()=>{if(!geo||!marks.current||width<140||height<100)return;
 const projection=geoAlbersUsa().fitExtent([[8,8],[width-8,height-8]],geo),path=geoPath(projection);
 
 const paths=select(marks.current).selectAll<SVGPathElement,CountyFeature>('path').data(geo.features,countyId).join('path').attr('d',f=>path(f)).attr('stroke','#fff').attr('stroke-width',.25).attr('fill','#638da8');
 paths.selectAll('title').data(f=>[countyId(f)]).join('title').text(d=>d);
 },[geo,width,height]);
 return <main className="flex flex-col w-full h-full"><header className="p-2 font-semibold">US counties — historical geometry snapshot</header><div ref={ref} className="relative flex-1 min-h-0"><svg className="absolute inset-0 w-full h-full" role="img" aria-label="Simple County Map"><g ref={marks}/></svg>{error&&<p>{error}</p>}</div><p className="text-xs p-2">{featureCount} polygon features; Albers USA projection. Historical source boundary vintage unverified.</p></main>;
}
