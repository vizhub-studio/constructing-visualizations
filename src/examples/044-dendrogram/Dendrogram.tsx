import { useEffect, useMemo, useRef } from 'react';
import { margin, renderDendrogram } from './renderDendrogram';
import { useDimensions } from './useDimensions';
import { useHierarchyDataset } from './useHierarchyDataset';
import { buildHierarchy, contentHeight, layoutDendrogram } from './dendrogram';

export function Dendrogram() {
  const { data, error } = useHierarchyDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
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
  const svgHeight = contentHeight(leafCount, height);
  const layout = useMemo(() => {
    if (
      !model?.root ||
      width <= margin.left + margin.right + 100 ||
      svgHeight <= margin.top + margin.bottom
    )
      return null;
    const breadth = svgHeight - margin.top - margin.bottom;
    return {
      root: layoutDendrogram(
        model.root,
        width - margin.left - margin.right,
        breadth,
      ),
      leafSpacing: breadth / leafCount,
    };
  }, [model, width, svgHeight, leafCount]);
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
          width={width}
          height={svgHeight}
          role="img"
          aria-label="Dendrogram of the UN M49 hierarchy of world regions and countries"
        >
          <g ref={layer} />
        </svg>
      </div>
    </main>
  );
}
