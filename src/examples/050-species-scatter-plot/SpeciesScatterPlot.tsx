import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset } from './usePenguinsDataset';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { SpeciesLegend } from './SpeciesLegend';
import { DataStatus } from './DataStatus';

export function SpeciesScatterPlot() {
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
    <div className="flex flex-col w-full h-full">
      <SpeciesLegend />
      <div ref={divRef} className="relative flex-1 min-h-0">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of Palmer Penguins bill length and bill depth by species"
      >
        <Marks data={filteredData} scales={readyScales} />
        <Axes scales={readyScales} height={height} />
        <Labels width={width} height={height} />
      </svg>
      </div>
    </div>
  );
}
