import { useMemo } from 'react';
import { pack } from 'd3-hierarchy';
import {
  buildPopulationModel,
  type HierarchyRow,
  type Population,
  type PopulationNode,
} from './populationModel';
import { regionColor } from './regionColor';
import type { Dimensions } from './useDimensions';

interface Data {
  population: Population[];
  hierarchy: HierarchyRow[];
}

export function usePackedRoot(data: Data | null, dimensions: Dimensions | null) {
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        value: buildPopulationModel(data.population, data.hierarchy),
        error: '',
      };
    } catch (err) {
      return { value: null, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    if (!dimensions || !model?.value?.root.value) return null;
    const { width, height } = dimensions;
    if (width < 100 || height < 100) return null;
    return pack<PopulationNode>().size([width, height]).padding(5)(
      model.value.root.copy(),
    );
  }, [model, dimensions]);
  const color = useMemo(
    () => regionColor(model?.value?.regionTotals.keys() ?? []),
    [model],
  );
  return { model, root, color };
}
