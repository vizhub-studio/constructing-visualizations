import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { Marks } from './Marks';
import { filterRows, xValue, yValue } from './config';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function ScatterplotBasic() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const filteredData = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: filteredData,
    dimensions,
    xValue,
    yValue,
  });

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Scatter plot of penguin bill length and bill depth"
      >
        {filteredData?.length && scales ? (
          <Marks data={filteredData} scales={scales} />
        ) : null}
      </svg>
    </div>
  );
}
