import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { renderMarks } from './renderMarks';
import { motionTiming, transitionName } from './transitions';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import type { PenguinRow } from './usePenguinsDataset';

import {
  margin, baselineColor, selectedColor, type Interval,
} from './histogramConfig';
import { useHistogramPlot } from './useHistogramPlot';
import { useBrush } from './useBrush';

export type { Interval } from './histogramConfig';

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
  const renderedPlot = useRef<object | null>(null);
  const timing = motionTiming(usePrefersReducedMotion());
  const { bins, plot, selected } = useHistogramPlot(
    data, filteredData, value, width, height,
  );

  // Background bins use the full data, so they are redrawn only when data or
  // size changes, never on a brush event.
  useEffect(() => {
    if (!baselineLayer.current) return;
    if (!plot || !bins) {
      select(baselineLayer.current).selectAll('rect')
        .interrupt(transitionName).remove();
      return;
    }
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
    if (!selectedLayer.current) return;
    if (!plot || !selected) {
      select(selectedLayer.current).selectAll('rect')
        .interrupt(transitionName).remove();
      return;
    }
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
    if (!xAxis.current || !yAxis.current) return;
    if (!plot) {
      select(xAxis.current).selectAll('*').remove();
      select(yAxis.current).selectAll('*').remove();
      return;
    }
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

  useBrush(brushLayer, plot, width, height, interval, onInterval);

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
