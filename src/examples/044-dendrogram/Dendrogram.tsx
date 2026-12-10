import { useEffect, useMemo, useRef } from 'react';
import { margin, renderDendrogram } from './renderDendrogram';
import { useDimensions } from './useDimensions';
import { useHierarchyDataset } from './useHierarchyDataset';
import { buildHierarchy, contentHeight, layoutDendrogram } from './dendrogram';

export function Dendrogram() {
  const { data, error } = useHierarchyDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return { root: buildHierarchy(data), error: '' };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);
  const leafCount = model?.root?.leaves().length ?? 0;
  const svgHeight = dimensions && contentHeight(leafCount, dimensions.height);
  const layout = useMemo(() => {
    if (
      !model?.root ||
      !dimensions ||
      svgHeight === null ||
      dimensions.width <= margin.left + margin.right + 100 ||
      svgHeight <= margin.top + margin.bottom
    )
      return null;
    const breadth = svgHeight - margin.top - margin.bottom;
    return {
      root: layoutDendrogram(
        model.root,
        dimensions.width - margin.left - margin.right,
        breadth,
      ),
      leafSpacing: breadth / leafCount,
    };
  }, [model, dimensions, svgHeight, leafCount]);
  useEffect(() => {
    if (layout && layer.current)
      renderDendrogram(layer.current, layout.root, layout.leafSpacing);
  }, [layout]);
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-sm">
        {model?.root
          ? `UN M49 geographic hierarchy as a dendrogram: ${leafCount} countries and areas aligned at the right; hover a node for its ancestry.`
          : 'Loading hierarchy…'}
      </header>
      {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
      <div ref={ref} className="relative flex-1 min-h-0 overflow-y-auto">
        <svg
          width={dimensions?.width}
          height={svgHeight ?? undefined}
          role="img"
          aria-label="Dendrogram of the UN M49 hierarchy of world regions and countries"
        >
          {layout && <g ref={layer} />}
        </svg>
      </div>
    </main>
  );
}
