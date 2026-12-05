import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { renderCircles } from './renderCircles';
import { xValue, yValue } from './config';

export function ScatterplotBasic() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();
  const data = usePenguinsDataset();
  const scales = useScales({ data, ...dimensions, xValue, yValue });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !dimensions.width || !dimensions.height || !data || !scales)
      return;

    renderCircles(select(svg), {
      data,
      xScale: scales.xScale,
      yScale: scales.yScale,
      xValue,
      yValue,
    });
  }, [dimensions, data, scales]);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of penguin bill length and bill depth"
      ></svg>
    </div>
  );
}
