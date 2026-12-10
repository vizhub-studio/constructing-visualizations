import { useId, useMemo, useState } from 'react';
import { useDimensions } from './useDimensions';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useScales } from './useScales';
import { filterRows, margin, xValue, yValue } from './config';
import { DataStatus } from './DataStatus';
import { AccessibleLayers } from './AccessibleLayers';
import { navigationKeys, nextIndex } from './navigation';
import { PointDetails } from './PointDetails';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';
export function AccessibleScatterPlot() {
  const { ref, dimensions } = useDimensions();
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const rows = useMemo(() => filterRows(data), [data]);
  const scales = useScales({
    data: rows,
    ...dimensions,
    margin,
    xValue,
    yValue,
  });
  const [index, setIndex] = useState<number | null>(null);
  const active = index === null ? null : (rows?.[index] ?? null);
  const instructions = useId(),
    details = useId();
  const { width, height } = dimensions;
  return (
    <div className="flex flex-col w-full h-full">
      <p id={instructions} className="p-2 text-sm">
        Focus chart. Arrow keys browse records; Home and End jump. Escape clears
        details. Tap a point to select or clear it.
      </p>
      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-label="Palmer Penguins scatter plot"
        aria-describedby={active ? instructions + ' ' + details : instructions}
        className="relative flex-1 min-h-0 focus-visible:ring-2
          focus-visible:ring-inset focus-visible:ring-blue-700"
        onKeyDown={(event) => {
          if (!navigationKeys.includes(event.key)) return;
          event.preventDefault();
          event.stopPropagation();
          setIndex((i) => nextIndex(i, event.key, rows?.length ?? 0));
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIndex(null);
          }
        }}
      >
        <DataStatus data={rows} error={error} />
        {rows &&
          scales &&
          width > margin.left + margin.right &&
          height > margin.top + margin.bottom && (
            <AccessibleLayers
              rows={rows}
              scales={scales}
              width={width}
              height={height}
              index={index}
              setIndex={setIndex}
            />
          )}
      </div>
      <PointDetails
        id={details}
        row={active}
        index={index}
        count={rows?.length ?? 0}
      />
    </div>
  );
}
