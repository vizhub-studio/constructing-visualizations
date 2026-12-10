import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { SpeciesLegend } from './SpeciesLegend';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function SpeciesScatterPlot() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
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
          aria-label="Penguin bill length and depth by species"
        >
          <Marks data={filteredData} scales={readyScales} />
          <Axes scales={readyScales} height={height} />
          <Labels width={width} height={height} />
        </svg>
      </div>
    </div>
  );
}
