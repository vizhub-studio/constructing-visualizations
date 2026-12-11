import { useEffect, useRef } from 'react';
import { renderCells } from './renderCells';
import { PopulationFooter } from './PopulationFooter';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';
import { useTreemapRoot } from './useTreemapRoot';
import { rootLabel } from './treemapModel';

export function Treemap() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const { model, root, color } = useTreemapRoot(data, dimensions);
  useEffect(() => {
    if (root && layer.current) renderCells(layer.current, root, color);
  }, [root, color]);
  const missing = model?.value?.missing ?? [];
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-center text-xl">{rootLabel}</header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={rootLabel + ', grouped by UN M49 region and subregion'}
        >
          {root && <g ref={layer} className="marks" />}
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
      <PopulationFooter missing={missing} />
    </main>
  );
}
