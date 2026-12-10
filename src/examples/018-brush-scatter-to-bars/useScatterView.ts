import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { useScatterScales } from './useScatterScales';
import { filterRows } from './filterRows';
import { createBrushPredicate, type DomainRect } from './brushPredicate';
import { margin } from './config';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './PenguinRow';

interface Options {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
  brushRange: DomainRect | null;
  hoveredSpecies: string | null;
}

export function useScatterView(options: Options) {
  const { data, dimensions, xColumn, yColumn, brushRange } = options;
  const { hoveredSpecies } = options;
  const xValue = xColumn.accessor;
  const yValue = yColumn.accessor;
  const filteredData = useMemo(
    () => filterRows(data, xColumn, yColumn),
    [data, xColumn, yColumn],
  );
  const scales = useScatterScales({
    data: filteredData,
    dimensions,
    margin,
    xValue,
    yValue,
  });
  const isSelected = useMemo(
    () => createBrushPredicate(brushRange, xValue, yValue),
    [brushRange, xValue, yValue],
  );
  const ariaLabel =
    `Scatter plot of Palmer Penguins showing ${xColumn.label} against ` +
    `${yColumn.label}, colored by species, with a brush to select a region`;
  const text = { xAxisLabel: xColumn.label, yAxisLabel: yColumn.label };
  const marks = { xValue, yValue, isSelected, hoveredSpecies };
  return { filteredData, scales, ariaLabel, text, marks };
}
