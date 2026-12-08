import { useEffect, useMemo, useRef } from 'react';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { renderCircles } from './renderCircles';
import { xValue, yValue } from './config';

export function ScatterplotBasic() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = usePenguinsDataset();
  const valid = useMemo(() => data?.filter((row) =>
    Number.isFinite(xValue(row)) && Number.isFinite(yValue(row)),
  ) ?? null, [data]);
  const scales = useScales({ data: valid, ...dimensions, xValue, yValue });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !dimensions.width || !dimensions.height || !valid?.length || !scales)
      return;

    renderCircles(select(svg), {
      data: valid,
      xScale: scales.xScale,
      yScale: scales.yScale,
      xValue,
      yValue,
    });
  }, [dimensions, valid, scales]);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Loading penguins…</p>;
  if (!data.length) return <p role="status">No penguin records.</p>;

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
