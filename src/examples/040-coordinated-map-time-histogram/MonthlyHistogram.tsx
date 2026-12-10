import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { months } from './stormCounts';

interface Props {
  counts: ReadonlyMap<number, number>;
  selection: number | null;
  toggle: (month: number) => void;
  width: number;
  height: number;
  top: number;
}

export function MonthlyHistogram({
  counts,
  selection,
  toggle,
  width,
  height,
  top,
}: Props) {
  const marks = useRef<SVGGElement>(null),
    xAxis = useRef<SVGGElement>(null),
    yAxis = useRef<SVGGElement>(null);
  const bottom = height - 32;
  const scales = useMemo(
    () => ({
      x: scaleBand<number>()
        .domain(months)
        .range([45, width - 12])
        .padding(0.12),
      y: scaleLinear()
        .domain([0, Math.max(1, ...counts.values())])
        .nice()
        .range([bottom, top + 15]),
    }),
    [counts, width, bottom, top],
  );
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .style('font-size', '12px')
      .call(axisBottom(scales.x).tickFormat(String));
    select(yAxis.current)
      .style('font-size', '12px')
      .call(axisLeft(scales.y).ticks(3));
  }, [scales]);
  useEffect(() => {
    if (!marks.current) return;
    const { x, y } = scales;
    const bars = select(marks.current)
      .selectAll<SVGRectElement, number>('rect')
      .data(months, (month) => month)
      .join('rect')
      .attr('x', (month) => x(month)!)
      .attr('width', x.bandwidth())
      .attr('y', (month) => y(counts.get(month) ?? 0))
      .attr('height', (month) => y(0) - y(counts.get(month) ?? 0))
      .attr('fill', (month) =>
        selection === null || selection === month ? '#4c78a8' : '#cbd5e1',
      )
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr('aria-pressed', (month) => String(selection === month))
      .attr(
        'aria-label',
        (month) =>
          'Month ' + month + ', ' + (counts.get(month) ?? 0) + ' reports',
      )
      .on('click.select', (_, month) => toggle(month))
      .on('keydown.select', (event: KeyboardEvent, month) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle(month);
        }
      });
    return () => {
      bars.on('.select', null);
    };
  }, [counts, scales, selection, toggle]);
  return (
    <g role="group" aria-label="Select a month">
      <g ref={marks} />
      <g ref={xAxis} transform={`translate(0,${bottom})`} />
      <g ref={yAxis} transform="translate(45,0)" />
    </g>
  );
}
