import { useEffect, useMemo, useRef } from 'react';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { renderCircles } from './renderCircles';
import { filterRows, xValue, yValue } from './config';
import { DataStatus } from './DataStatus';

export function ScatterplotBasic() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = usePenguinsDataset();
  const filteredData = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: filteredData,
    ...dimensions,
    xValue,
    yValue,
  });

  useEffect(() => {
    const svg = svgRef.current;
    const { width, height } = dimensions;
    if (!svg || !width || !height || !filteredData?.length || !scales) return;

    renderCircles(select(svg), {
      data: filteredData,
      xScale: scales.xScale,
      yScale: scales.yScale,
      xValue,
      yValue,
    });
  }, [dimensions, filteredData, scales]);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of penguin bill length and bill depth"
      ></svg>
    </div>
  );
}
