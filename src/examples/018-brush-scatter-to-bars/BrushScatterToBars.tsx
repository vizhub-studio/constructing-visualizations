import { useState } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useColorScale } from './useColorScale';
import { useEncodingState } from './useEncodingState';
import { useMeasureState } from './useMeasureState';
import { useBrushSelection } from './useBrushSelection';
import { CoordinatedHeader } from './CoordinatedHeader';
import { DataStatus } from './DataStatus';
import { ScatterPlot } from './ScatterPlot';
import { SpeciesBarChart } from './SpeciesBarChart';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

// A brush turns a region of the scatter plot into a filter. The parent owns
// the selection, converts it to a predicate over the rows, and feeds the
// matching rows to the bar chart, which re-aggregates them. This is the first
// example where an interaction in one view changes the data another view is
// built from.
export function BrushScatterToBars() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const colorScale = useColorScale(data);
  const encoding = useEncodingState();
  const menu = useMeasureState();
  const brush = useBrushSelection(data, encoding);
  // A transient hover that focuses one species in both views.
  const [hoveredSpecies, setHoveredSpecies] = useState<string | null>(null);
  const shared = { data, colorScale, hoveredSpecies };
  const { xColumn, yColumn } = encoding;

  return (
    <div className="flex flex-col w-full h-full">
      <CoordinatedHeader {...encoding} {...menu} {...brush.setters} />
      <div className="relative flex flex-1 min-h-0 flex-col lg:flex-row">
        <DataStatus data={data} error={error} />
        <ScatterPlot
          {...shared}
          xColumn={xColumn}
          yColumn={yColumn}
          brushRange={brush.brushRange}
          onBrush={brush.onBrush}
        />
        <SpeciesBarChart
          {...shared}
          filteredData={brush.filteredData}
          measure={menu.measure}
          onHoverSpecies={setHoveredSpecies}
        />
      </div>
    </div>
  );
}
