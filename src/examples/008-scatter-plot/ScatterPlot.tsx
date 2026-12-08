import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { DataStatus } from './DataStatus';

export function ScatterPlot() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = usePenguinsDataset();
  const filteredData = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: filteredData,
    ...dimensions,
    margin,
    xValue,
    yValue,
  });
  const { width, height } = dimensions;
  const readyScales = width && height ? scales : null;

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of Palmer Penguins bill length and bill depth"
      >
        <Marks data={filteredData} scales={readyScales} />
        <Axes scales={readyScales} height={height} />
        <Labels width={width} height={height} />
      </svg>
    </div>
  );
}
