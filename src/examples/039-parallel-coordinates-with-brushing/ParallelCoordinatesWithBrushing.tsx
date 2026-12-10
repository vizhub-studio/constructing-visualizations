import { useEffect, useMemo, useRef, useState } from 'react';
import { scalePoint } from 'd3-scale';
import { line } from 'd3-shape';
import { renderLines, highlightLines } from './renderLines';
import { useDimensions } from './useDimensions';
import { useOpenRouterModels } from './useOpenRouterModels';
import {
  axes,
  axisScale,
  matchesFilters,
  prepareModels,
  type Filters,
  type ModelRow,
} from './openRouterModels';
import {
  top,
  bottom,
  side,
  selectedColor,
  baselineColor,
  formatUsd,
} from './config';
import { useAxisBrushes } from './useAxisBrushes';

export function ParallelCoordinatesWithBrushing() {
  const { data, error } = useOpenRouterModels();
  const { ref, dimensions } = useDimensions();
  const marks = useRef<SVGGElement>(null),
    axesLayer = useRef<SVGGElement>(null);
  const baseline = useRef<SVGGElement>(null);
  const [filters, setFilters] = useState<Filters>({});
  const model = useMemo(() => data && prepareModels(data), [data]);
  const selected = useMemo(
    () =>
      model &&
      new Set(model.eligible.filter((row) => matchesFilters(row, filters))),
    [model, filters],
  );
  const scales = useMemo(() => {
    if (!model || !dimensions) return null;
    const { width, height } = dimensions;
    if (width < 220 || height < top + bottom + 60) return null;
    const x = scalePoint<string>()
      .domain(axes.map((axis) => axis.key))
      .range([side, width - side]);
    const ys = axes.map((axis) =>
      axisScale(axis, model, [height - bottom, top]),
    );
    return { x, ys };
  }, [model, dimensions]);
  useAxisBrushes(axesLayer, scales, dimensions, filters, setFilters);
  useEffect(() => {
    if (!marks.current || !baseline.current || !scales || !model) return;
    const path = line<[number, number]>().defined((point) =>
      Number.isFinite(point[1]),
    );
    const geometry = (row: ModelRow) =>
      path(
        axes.map(
          (axis, i) =>
            [scales.x(axis.key)!, scales.ys[i]?.(axis.value(row)) ?? NaN] as [
              number,
              number,
            ],
        ),
      );
    renderLines(
      baseline.current,
      model.eligible,
      geometry,
      baselineColor,
      0.48,
    );
    renderLines(marks.current, model.eligible, geometry, selectedColor, 0.35);
  }, [model, scales]);
  useEffect(() => {
    if (marks.current && selected) highlightLines(marks.current, selected);
  }, [model, scales, selected]);
  return (
    <main className="flex flex-col w-full h-full">
      {error && <p role="alert">{error}</p>}
      <header className="p-2 flex flex-wrap gap-2 items-baseline">
        <span className="count">
          {model && selected
            ? `${selected.size} / ${model.eligible.length} models match`
            : 'Loading OpenRouter models…'}
        </span>
        <button onClick={() => setFilters({})}>Clear filters</button>
        {model && (
          <span className="snapshot sr-only">
            OpenRouter snapshot {model.snapshotDates.join(', ')} ·{' '}
            {model.free.length} free models shown at $0 ·{' '}
            {model.excluded.length} negative-price records excluded
          </span>
        )}
      </header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="bg-white text-[#222]"
          width={dimensions?.width}
          height={dimensions?.height}
          role="img"
          aria-label="Parallel coordinates of OpenRouter models: context length, input price and output price, with axis brushes"
        >
          {scales && (
            <>
              <g ref={baseline} className="baseline-lines" />
              <g ref={marks} className="marks" />
              <g ref={axesLayer} />
            </>
          )}
        </svg>
      </div>
      {model && (
        <p className="note sr-only">
          Input and output prices share one $0–{model.priceDomain[1]} axis so
          their heights compare directly. Half of models cost at most{' '}
          {formatUsd(model.medians.input)} (input) and{' '}
          {formatUsd(model.medians.output)} (output) per million tokens, so most
          lines sit near the bottom. Brush an axis to filter; brush near zero to
          separate low prices.
        </p>
      )}
    </main>
  );
}
