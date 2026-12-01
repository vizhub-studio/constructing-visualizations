import { useEffect,useRef } from 'react';
import { select } from 'd3-selection';
import { symbol,symbolCircle,symbolSquare,symbolTriangle,symbolDiamond,symbolCross } from 'd3-shape';
import { hsl } from 'd3-color';
const labels=['X position','Y position','Size (area)','Length','Shape','Hue','Lightness','Saturation'];
const shapes=[symbolCircle,symbolSquare,symbolTriangle,symbolDiamond,symbolCross];
export function LabeledMarksAndChannels(){
 const ref=useRef<SVGGElement>(null);
 useEffect(()=>{
  if(!ref.current)return;
  const rows=select(ref.current).selectAll<SVGGElement,string>('g.row').data(labels).join('g').attr('class','row').attr('transform',(_,i)=>'translate(0,'+(25+i*49)+')');
  rows.selectAll('text').data(d=>[d]).join('text').attr('x',8).attr('y',4).text(d=>d);
  rows.each(function(label){
   select(this).selectAll<SVGPathElement,number>('path').data([0,1,2,3,4]).join('path').attr('d',i=>label==='Length'?'M0,0 h'+(8+i*8)+' v8 h-'+(8+i*8)+'Z':symbol().type(label==='Shape'?shapes[i]:symbolCircle).size(label==='Size (area)'?35+i*70:125)()).attr('transform',i=>'translate('+(165+(label==='X position'?i*i*23:i*100))+','+(label==='Y position'?12-i*6:0)+')').attr('fill',i=>label==='Hue'?hsl(i*72,.7,.46).formatHex():label==='Lightness'?hsl(210,0,.15+i*.18).formatHex():label==='Saturation'?hsl(210,i*.23,.5).formatHex():'#333');
  });
 },[]);
 return <svg viewBox="0 0 600 410" className="w-full h-full" role="img" aria-label="Eight visual channels illustrated with five marks each"><g ref={ref}/></svg>;
}
