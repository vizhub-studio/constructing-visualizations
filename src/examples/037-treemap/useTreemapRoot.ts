import { useMemo } from 'react';
import { treemap } from 'd3-hierarchy';
import {
  buildTreemapModel,
  type HierarchyRow,
  type Population,
  type TreemapNode,
} from './treemapModel';
import { regionColor } from './regionColor';
import type { Dimensions } from './useDimensions';

interface Data {
  population: Population[];
  hierarchy: HierarchyRow[];
}

export function useTreemapRoot(data: Data | null, dimensions: Dimensions | null) {
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        value: buildTreemapModel(data.population, data.hierarchy),
        error: '',
      };
    } catch (err) {
      return { value: null, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    const value = model?.value;
    if (!dimensions || !value?.root.value) return null;
    const { width, height } = dimensions;
    if (width < 100 || height < 100) return null;
    return treemap<TreemapNode>()
      .size([width, height])
      .paddingOuter(3)
      .paddingTop((node) => (node.depth <= 1 ? 20 : 2))
      .paddingInner(2)(value.root.copy());
  }, [model, dimensions]);
  const color = useMemo(
    () => regionColor(model?.value?.regionTotals.keys() ?? []),
    [model],
  );
  return { model, root, color };
}
