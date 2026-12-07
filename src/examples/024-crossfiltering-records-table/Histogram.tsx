import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import {
  brushX,
  brushSelection,
  type BrushBehavior,
  type D3BrushEvent,
} from 'd3-brush';
import { scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { renderMarks } from './renderMarks';
import { histogramBins, selectedBins } from './bins';
import { motionTiming, transitionName } from './transitions';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import type { PenguinRow } from './usePenguinsDataset';

export type Interval = [number, number];
const margin = { top: 28, right: 12, bottom: 44, left: 54 };
const baselineColor = '#d0d0d0';
const selectedColor = '#000';

interface Props {
  data: PenguinRow[];
  filteredData: PenguinRow[];
  value: (row: PenguinRow) => number;
  label: string;
  interval: Interval | null;
  onInterval: (range: Interval | null) => void;
}

export function Histogram({
  data,
  filteredData,
  value,
  label,
  interval,
  onInterval,
}: Props) {
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const baselineLayer = useRef<SVGGElement>(null);
  const selectedLayer = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const brushLayer = useRef<SVGGElement>(null);
  const onIntervalRef = useRef(onInterval);
  useEffect(() => {
    onIntervalRef.current = onInterval;
  }, [onInterval]);
  const behaviorRef = useRef<BrushBehavior<unknown> | null>(null);
  const renderedPlot = useRef<object | null>(null);
  const timing = motionTiming(usePrefersReducedMotion());
  const bins = useMemo(() => histogramBins(data, value), [data, value]);
  const plot = useMemo(() => {
    if (
      !bins ||
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;
    const x = scaleLinear()
      .domain(bins.domain)
      .range([margin.left, width - margin.right]);
    const y = scaleLinear()
      .domain([0, Math.max(1, ...bins.baseline.map((b) => b.length))])
      .nice()
      .range([height - margin.bottom, margin.top]);
    return { x, y };
  }, [bins, width, height]);
  const selected = useMemo(
    () => (bins ? selectedBins(bins.generator, filteredData, value) : null),
    [bins, filteredData, value],
  );

  // Background bins use the full data, so they are redrawn only when data or
  // size changes, never on a brush event.
  useEffect(() => {
    if (!plot || !bins || !baselineLayer.current) return;
    renderMarks(select(baselineLayer.current), {
      ...plot,
      bins: bins.baseline,
      className: 'baseline',
      color: baselineColor,
      timing,
      immediate: true,
    });
  }, [plot, bins, timing]);

  // Highlighted bins follow every active filter. They animate when the filter
  // changes and snap when the plot itself changed (resize).
  useEffect(() => {
    if (!plot || !selected || !selectedLayer.current) return;
    renderMarks(select(selectedLayer.current), {
      ...plot,
      bins: selected,
      className: 'selected',
      color: selectedColor,
      timing,
      immediate: renderedPlot.current !== plot,
    });
    renderedPlot.current = plot;
  }, [plot, selected, timing]);

  useEffect(() => {
    if (!plot || !xAxis.current || !yAxis.current) return;
    select(xAxis.current).call(axisBottom(plot.x).ticks(5));
    select(yAxis.current).call(axisLeft(plot.y).ticks(4));
  }, [plot]);

  // Stop running transitions when the histogram unmounts.
  useEffect(() => {
    const layers = [baselineLayer.current, selectedLayer.current];
    return () => {
      for (const layer of layers)
        if (layer) select(layer).selectAll('rect').interrupt(transitionName);
    };
  }, []);

  // Install the brush once per plot size, reading the latest callback from a
  // ref so re-renders with new selected records do not rebuild the behavior.
  useEffect(() => {
    if (!plot || !brushLayer.current) return;
    const layer = select(brushLayer.current);
    const behavior = brushX<unknown>()
      .extent([
        [margin.left, margin.top],
        [width - margin.right, height - margin.bottom],
      ])
      .on('brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        const pixels = event.selection as Interval | null;
        onIntervalRef.current(
          pixels ? [plot.x.invert(pixels[0]), plot.x.invert(pixels[1])] : null,
        );
      });
    behaviorRef.current = behavior;
    layer.call(behavior);
    return () => {
      layer.on('.brush', null);
      behaviorRef.current = null;
    };
  }, [plot, width, height]);
  // Move the overlay only when a resize or external state update changes it.
  useEffect(() => {
    const behavior = behaviorRef.current;
    if (!behavior || !plot || !brushLayer.current) return;
    const layer = select(brushLayer.current);
    const current = brushSelection(brushLayer.current) as Interval | null;
    const next = interval ? (interval.map(plot.x) as Interval) : null;
    if (current === null && next === null) return;
    if (
      current &&
      next &&
      current.every((v, i) => Math.abs(v - next[i]) < 0.001)
    )
      return;
    layer.call(behavior.move, next);
  }, [plot, interval]);

  return (
    <div ref={ref} className="relative w-full h-full min-h-[180px]">
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label={label + ' histogram'}
      >
        <text
          x={(margin.left + width - margin.right) / 2}
          y={height - 5}
          fontSize={14}
          textAnchor="middle"
        >
          {label}
        </text>
        <text
          transform={`translate(14,${(height + margin.top - margin.bottom) / 2}) rotate(-90)`}
          fontSize={14}
          textAnchor="middle"
        >
          Count
        </text>
        <g ref={baselineLayer} className="baseline-bins" />
        <g ref={selectedLayer} className="selected-bins" />
        <g
          ref={xAxis}
          transform={'translate(0,' + (height - margin.bottom) + ')'}
        />
        <g ref={yAxis} transform={'translate(' + margin.left + ',0)'} />
        <g ref={brushLayer} />
      </svg>
    </div>
  );
}
