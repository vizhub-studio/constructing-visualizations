import 'd3-transition';
import { useEffect, useMemo, useRef, useState } from 'react';
import { scalePoint } from 'd3-scale';
import { axisLeft } from 'd3-axis';
import { brushY, brushSelection, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { line } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useOpenRouterModels } from './useOpenRouterModels';
import {
  axes, axisScale, matchesFilters, prepareModels,
  type AxisKey, type AxisScale, type Filters, type Interval, type ModelRow,
} from './openRouterModels';

const top = 24, bottom = 48, side = 70;
const selectedColor = '#80cfff';
const formatUsd = (value: number) => '$' + value.toLocaleString('en-US', { maximumFractionDigits: 3 });

interface AxisBrush {
  key: AxisKey;
  layer: SVGGElement;
  behavior: BrushBehavior<unknown>;
  y: AxisScale;
}

function renderLines(layer: SVGGElement, rows: ModelRow[], selected: Set<ModelRow>, path: (row: ModelRow) => string | null) {
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 160;
  const paths = select(layer).selectAll<SVGPathElement, ModelRow>('path')
    .data(rows.filter(row => selected.has(row)), row => row.model_id);
  paths.exit().interrupt().transition().duration(duration).attr('opacity', 0).remove();
  paths.enter().append('path').attr('opacity', 0).merge(paths)
    .interrupt().attr('d', path).attr('fill', 'none').attr('stroke', selectedColor)
    .style('mix-blend-mode', 'screen').style('pointer-events', 'none')
    .transition().duration(duration).attr('opacity', 0.48);
}

export function ParallelCoordinatesWithBrushing() {
  const { data, error } = useOpenRouterModels();
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null), axesLayer = useRef<SVGGElement>(null);
  const brushes = useRef<AxisBrush[]>([]);
  const [filters, setFilters] = useState<Filters>({});
  const model = useMemo(() => data && prepareModels(data), [data]);
  const selected = useMemo(() => model && new Set(model.eligible.filter(row => matchesFilters(row, filters))), [model, filters]);
  const scales = useMemo(() => {
    if (!model || width < 220 || height < top + bottom + 60) return null;
    const x = scalePoint<string>().domain(axes.map(axis => axis.key)).range([side, width - side]);
    const ys = axes.map(axis => axisScale(axis, model, [height - bottom, top]));
    return { x, ys };
  }, [model, width, height]);
  useEffect(() => {
    if (!scales || !axesLayer.current) return;
    const groups = select(axesLayer.current).selectAll<SVGGElement, typeof axes[number]>('g.axis')
      .data(axes, axis => axis.key).join('g').attr('class', 'axis').attr('transform', axis => `translate(${scales.x(axis.key)},0)`);
    const installed: AxisBrush[] = [];
    groups.each(function (axis, i) {
      const g = select(this), y = scales.ys[i];
      g.selectAll('text.label').data([axis]).join('text').attr('class', 'label').attr('y', height - 12)
        .attr('text-anchor', 'middle').attr('fill','white').attr('font-size', width < 420 ? 9 : 11).text(d => d.label);
      if (!y) return;
      g.selectAll<SVGGElement, unknown>('g.ticks').data([null]).join('g').attr('class', 'ticks')
        .call(axisLeft(y).ticks(5, axis.scale === 'log' ? '~s' : '$~f'));
      g.selectAll('.ticks text').attr('fill','white').attr('stroke','#090f10').attr('stroke-width',3).style('paint-order','stroke');
      const half = Math.min(35, scales.x.step() / 3);
      const behavior = brushY<unknown>().extent([[-half, top], [half, height - bottom]])
        .on('brush end', (event: D3BrushEvent<unknown>) => {
          if (!event.sourceEvent) return;
          const pixels = event.selection as Interval | null;
          setFilters(previous => {
            const next = { ...previous };
            if (pixels) next[axis.key] = [y.invert(pixels[1]), y.invert(pixels[0])];
            else delete next[axis.key];
            return next;
          });
        });
      const layer = g.selectAll<SVGGElement, unknown>('g.brush').data<unknown>([null]).join('g').attr('class', 'brush').call(behavior).node();
      if (layer) installed.push({ key: axis.key, layer, behavior, y });
    });
    brushes.current = installed;
    return () => {
      for (const brush of installed) select(brush.layer).on('.brush', null);
      brushes.current = [];
    };
  }, [scales, height, width]);
  useEffect(() => {
    for (const { key, layer, behavior, y } of brushes.current) {
      const range = filters[key];
      const next: Interval | null = range ? [y(range[1]), y(range[0])] : null;
      const current = brushSelection(layer) as Interval | null;
      if (!current && !next) continue;
      if (current && next && current.every((v, i) => Math.abs(v - next[i]) < 0.001)) continue;
      select<SVGGElement, unknown>(layer).call(behavior.move, next);
    }
  }, [scales, filters]);
  useEffect(() => {
    if (!marks.current || !scales || !model || !selected) return;
    const path = line<[number, number]>().defined(point => Number.isFinite(point[1]));
    renderLines(marks.current, model.eligible, selected, row => path(axes.map((axis, i) =>
      [scales.x(axis.key)!, scales.ys[i]?.(axis.value(row)) ?? NaN] as [number, number])));
  }, [model, scales, selected]);
  if (error) return <p role="alert">{error}</p>;
  return <main className="flex flex-col w-full h-full">
    <header className="p-2 flex flex-wrap gap-2 items-baseline">
      <span className="count">{model && selected
        ? `${selected.size} / ${model.eligible.length} models match`
        : 'Loading OpenRouter models…'}</span>
      <button onClick={() => setFilters({})}>Clear filters</button>
      {model && <span className="snapshot text-xs">
        OpenRouter snapshot {model.snapshotDates.join(', ')} · {model.free.length} free models shown at $0 · {model.excluded.length} negative-price records excluded
      </span>}
    </header>
    <div ref={ref} className="relative flex-1 min-h-0">
      <svg style={{ background: '#090f10', color: '#aab7ba' }} width={width} height={height} role="img" aria-label="Parallel coordinates of OpenRouter models: context length, input price and output price, with axis brushes">
        {scales && <><g ref={marks} className="marks" /><g ref={axesLayer} /></>}
      </svg>
    </div>
    {model && <p className="note px-2 pb-1 text-xs">
      Input and output prices share one $0–{model.priceDomain[1]} axis so their heights compare directly. Half of models cost at most {formatUsd(model.medians.input)} (input) and {formatUsd(model.medians.output)} (output) per million tokens, so most lines sit near the bottom. Brush an axis to filter; brush near zero to separate low prices.
    </p>}
  </main>;
}
