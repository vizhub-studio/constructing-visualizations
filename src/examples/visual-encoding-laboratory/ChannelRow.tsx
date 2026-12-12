import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { Channel } from './channels';
import { fontSize, margin, rowLabelGap } from './config';

interface Props {
  channel: Channel;
  row: number;
  values: number[];
  width: number;
  rowHeight: number;
}

export function ChannelRow({ channel, row, values, width, rowHeight }: Props) {
  const cellsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!cellsRef.current) return;
    const cellWidth = width / values.length;
    const options = { values, cellWidth, cellHeight: rowHeight };
    channel.render(select(cellsRef.current), options);
  }, [channel, values, width, rowHeight]);

  return (
    <g transform={`translate(${margin.left},${margin.top + row * rowHeight})`}>
      <rect width={width} height={rowHeight} fill="none" stroke="#ccc" />
      <text
        x={-rowLabelGap}
        y={rowHeight / 2}
        textAnchor="end"
        dominantBaseline="middle"
        fontSize={fontSize}
        fontFamily="sans-serif"
      >
        {channel.label}
      </text>
      <g ref={cellsRef} className="cells" />
    </g>
  );
}
