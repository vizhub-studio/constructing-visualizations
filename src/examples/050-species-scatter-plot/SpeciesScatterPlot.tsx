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
    dimensions,
    margin,
    xValue,
    yValue,
  });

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
          {dimensions && scales && (
            <>
              <Marks data={filteredData} scales={scales} />
              <Axes scales={scales} height={dimensions.height} />
              <Labels {...dimensions} />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
