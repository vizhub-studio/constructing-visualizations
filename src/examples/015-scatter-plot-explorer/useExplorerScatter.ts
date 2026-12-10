import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { useScales } from './useScales';
import { filterRows } from './filterRows';
import { margin } from './config';
import { scatterAriaLabel } from './columns';
import { useData } from './DataContext';
import { useInteraction } from './InteractionContext';

export function useExplorerScatter(dimensions: Dimensions | null) {
  const { data, error } = useData();
  const { xColumn, yColumn } = useInteraction();
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScales({
    data: filteredData,
    dimensions,
    margin,
    xValue: xColumn.accessor,
    yValue: yColumn.accessor,
  });
  const ariaLabel = scatterAriaLabel(xColumn, yColumn) + ', colored by species';
  const axisLabels = { xAxisLabel: xColumn.label, yAxisLabel: yColumn.label };
  return { data, error, filteredData, scales, ariaLabel, axisLabels };
}
