import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderColorLegend, type LegendOptions } from './renderColorLegend';

export function ColorLegend(props: LegendOptions) {
  const { colorScale, labels, hoveredActivity, setHoveredActivity } = props;
  const groupRef = useRef<SVGGElement>(null);
  useEffect(() => {
    if (groupRef.current)
      renderColorLegend(select(groupRef.current), {
        colorScale,
        labels,
        hoveredActivity,
        setHoveredActivity,
      });
  }, [colorScale, labels, hoveredActivity, setHoveredActivity]);

  const width = Math.max(
    220,
    ...[...labels.values()].map((label) => 36 + label.length * 8),
  );
  return (
    <aside
      aria-label="Activity legend"
      className="shrink-0 overflow-auto
      max-h-[30%] min-[650px]:max-h-[50%] lg:max-h-none
      lg:w-64 flex flex-col"
    >
      <svg
        className="my-auto shrink-0"
        width={width}
        height={48 + colorScale.domain().length * 30}
      >
        <text x={12} y={18} fontSize={14}>
          Activity
        </text>
        <g
          className="color-legend"
          ref={groupRef}
          transform="translate(12,42)"
        />
      </svg>
    </aside>
  );
}
