import { useEffect, useMemo, useRef } from 'react';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { renderCircles } from './renderCircles';
import { filterRows, xValue, yValue } from './config';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function ScatterplotBasic() {
  const marksRef = useRef<SVGGElement>(null);
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(() => filterRows(data), [data]);
  const { width, height } = dimensions;
  const scales = useScales({
    data: filteredData,
    ...dimensions,
    xValue,
    yValue,
  });

  useEffect(() => {
    const marks = marksRef.current;
    if (!marks || !width || !height || !filteredData?.length || !scales) return;

    renderCircles(select(marks), {
      data: filteredData,
      xScale: scales.xScale,
      yScale: scales.yScale,
      xValue,
      yValue,
    });
  }, [width, height, filteredData, scales]);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of penguin bill length and bill depth"
      >
        {width && height && filteredData?.length && scales ? (
          <g ref={marksRef} className="marks" />
        ) : null}
      </svg>
    </div>
  );
}
