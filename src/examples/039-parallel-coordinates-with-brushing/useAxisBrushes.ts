import type { Dimensions } from './useDimensions';
import {
  useEffect,
  useRef,
  type RefObject,
  type Dispatch,
  type SetStateAction,
} from 'react';
import type { ScalePoint } from 'd3-scale';
import { axisLeft } from 'd3-axis';
import {
  brushY,
  brushSelection,
  type BrushBehavior,
  type D3BrushEvent,
} from 'd3-brush';
import { select } from 'd3-selection';
import { domainInterval } from './brushRange';
import {
  axes,
  type AxisKey,
  type AxisScale,
  type Filters,
  type Interval,
} from './openRouterModels';
import { top, bottom } from './config';

interface AxisBrush {
  key: AxisKey;
  layer: SVGGElement;
  behavior: BrushBehavior<unknown>;
  y: AxisScale;
}
export function useAxisBrushes(
  axesLayer: RefObject<SVGGElement | null>,
  scales: { x: ScalePoint<string>; ys: (AxisScale | null)[] } | null,
  dimensions: Dimensions | null,
  filters: Filters,
  setFilters: Dispatch<SetStateAction<Filters>>,
) {
  const brushes = useRef<AxisBrush[]>([]);
  useEffect(() => {
    if (!scales || !axesLayer.current || !dimensions) return;
    const { width, height } = dimensions;
    const groups = select(axesLayer.current)
      .selectAll<SVGGElement, (typeof axes)[number]>('g.axis')
      .data(axes, (axis) => axis.key)
      .join('g')
      .attr('class', 'axis')
      .attr('transform', (axis) => `translate(${scales.x(axis.key)},0)`);
    const installed: AxisBrush[] = [];
    groups.each(function (axis, i) {
      const g = select(this),
        y = scales.ys[i];
      g.selectAll('text.label')
        .data([axis])
        .join('text')
        .attr('class', 'label')
        .attr('y', height - 12)
        .attr('text-anchor', 'middle')
        .attr('fill', '#222')
        .attr('font-size', width < 420 ? 9 : 11)
        .text((d) => d.label);
      if (!y) return;
      g.selectAll<SVGGElement, unknown>('g.ticks')
        .data([null])
        .join('g')
        .attr('class', 'ticks text-xs')
        .call(axisLeft(y).ticks(5, axis.scale === 'log' ? '~s' : '$~f'));
      g.selectAll('.ticks text')
        .attr('fill', '#222')
        .attr('stroke', 'white')
        .attr('stroke-width', 3)
        .style('paint-order', 'stroke');
      const half = Math.min(35, scales.x.step() / 3);
      const behavior = brushY<unknown>()
        .extent([
          [-half, top],
          [half, height - bottom],
        ])
        .on('brush end', (event: D3BrushEvent<unknown>) => {
          if (!event.sourceEvent) return;
          const pixels = event.selection as Interval | null;
          setFilters((previous) => {
            const next = { ...previous };
            if (pixels) next[axis.key] = domainInterval(y, pixels);
            else delete next[axis.key];
            return next;
          });
        });
      const layer = g
        .selectAll<SVGGElement, unknown>('g.brush')
        .data<unknown>([null])
        .join('g')
        .attr('class', 'brush')
        .call(behavior)
        .node();
      if (layer) {
        select(layer)
          .select('.selection')
          .attr('fill', '#666')
          .attr('stroke', '#333');
        installed.push({ key: axis.key, layer, behavior, y });
      }
    });
    brushes.current = installed;
    return () => {
      for (const brush of installed) select(brush.layer).on('.brush', null);
      brushes.current = [];
    };
  }, [scales, dimensions, axesLayer, setFilters]);
  useEffect(() => {
    for (const { key, layer, behavior, y } of brushes.current) {
      const range = filters[key];
      const next: Interval | null = range ? [y(range[1]), y(range[0])] : null;
      const current = brushSelection(layer) as Interval | null;
      if (!current && !next) continue;
      if (
        current &&
        next &&
        current.every((v, i) => Math.abs(v - next[i]) < 0.001)
      )
        continue;
      select<SVGGElement, unknown>(layer).call(behavior.move, next);
    }
  }, [scales, filters]);
}
