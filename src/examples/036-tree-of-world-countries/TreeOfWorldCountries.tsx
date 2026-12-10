import { useEffect, useMemo, useRef, useState } from 'react';
import { useHierarchyDataset } from './useHierarchyDataset';
import { buildHierarchy, createTreeLayout, type Layout } from './treeLayout';
import { renderTree } from './renderTree';
import { useDimensions } from './useDimensions';

export function TreeOfWorldCountries() {
  const { data, error } = useHierarchyDataset();
  const [layout, setLayout] = useState<Layout>('cartesian');
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);

  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        root: buildHierarchy(data),
        error: '',
      };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);

  const root = useMemo(() => {
    if (!dimensions || !model?.root) return null;
    const { width, height } = dimensions;
    if (width < 150 || height < 150) return null;

    return createTreeLayout(model.root, layout, width, height);
  }, [model, layout, dimensions]);

  useEffect(() => {
    if (root && layer.current && dimensions) {
      const { width, height } = dimensions;
      renderTree(layer.current, root, layout === 'radial', width, height);
    }
  }, [root, layout, dimensions]);

  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 flex flex-wrap items-center gap-3">
        <span>
          World geographic hierarchy (M49); hover a node for its ancestry
        </span>
        <fieldset className="flex gap-2">
          <legend className="sr-only">Tree layout</legend>
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="tree-layout"
              checked={layout === 'cartesian'}
              onChange={() => setLayout('cartesian')}
            />{' '}
            Cartesian
          </label>
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="tree-layout"
              checked={layout === 'radial'}
              onChange={() => setLayout('radial')}
            />{' '}
            Radial
          </label>
        </fieldset>
      </header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={layout + ' tidy tree of world countries'}
        >
          {root && <g ref={layer} />}
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
      </div>
    </main>
  );
}
