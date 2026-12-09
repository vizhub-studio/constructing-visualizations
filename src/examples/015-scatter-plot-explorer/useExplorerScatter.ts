import { useMemo } from 'react';
import { useScales } from './useScales';
import { filterRows } from './filterRows';
import { margin } from './config';
import { scatterAriaLabel } from './columns';
import { useData } from './DataContext';
import { useInteraction } from './InteractionContext';

interface Dimensions {
  width: number;
  height: number;
}

// The rows that can be placed on the selected columns, and the scales that
// depend on the measured dimensions. Data and encodings come from context.
export function useExplorerScatter({ width, height }: Dimensions) {
  const { data, error } = useData();
  const { xColumn, yColumn } = useInteraction();
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScales({
    data: filteredData,
    width,
    height,
    margin,
    xValue: xColumn.accessor,
    yValue: yColumn.accessor,
  });
  const ariaLabel = scatterAriaLabel(xColumn, yColumn) + ', colored by species';
  const axisLabels = { xAxisLabel: xColumn.label, yAxisLabel: yColumn.label };
  return { data, error, filteredData, scales, ariaLabel, axisLabels };
}
