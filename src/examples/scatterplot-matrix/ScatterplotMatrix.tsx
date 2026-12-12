import { useEffect, useRef } from 'react';
import type { Window } from './selection';
import { useDimensions } from './useDimensions';
import { useCountyIndicatorsDataset } from './useCountyIndicatorsDataset';
import { gap } from './config';
import { renderCells } from './renderCells';
import { useMatrixModel } from './useMatrixModel';
import { MatrixSvg } from './MatrixSvg';
import { matrixSummary } from './matrixSummary';

export function ScatterplotMatrix() {
  const { data, error } = useCountyIndicatorsDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const active = useRef<Window | null>(null);
  const { model, scales, size, offset } = useMatrixModel(data, dimensions);
  useEffect(() => {
    if (model && scales && layer.current && size !== null && size > 2 * gap) {
      return renderCells(layer.current, model.cells, size, scales, active);
    }
  }, [model, scales, size]);
  const summary = matrixSummary(model?.join, error);
  return (
    <main className="flex flex-col w-full h-full">
      {error && <p role="alert">{error}</p>}
      <div ref={ref} className="relative flex-1 min-h-0">
        {dimensions && (
          <MatrixSvg dimensions={dimensions} summary={summary}
            offset={scales ? offset : null} layer={layer} />
        )}
        {!model && !error && (
          <p className="absolute top-12 left-2">Loading county indicators…</p>
        )}
      </div>
    </main>
  );
}
