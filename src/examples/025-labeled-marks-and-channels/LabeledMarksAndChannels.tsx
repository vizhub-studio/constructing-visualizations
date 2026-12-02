import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { symbol, symbolCircle, symbolSquare, symbolTriangle, symbolDiamond, symbolCross } from 'd3-shape';
import { hsl } from 'd3-color';

const channels = ['X position', 'Y position', 'Size (area)', 'Length', 'Shape', 'Hue', 'Lightness', 'Saturation'] as const;
type Channel = typeof channels[number];
const steps = [0, 1, 2, 3, 4];
const shapes = [symbolCircle, symbolSquare, symbolTriangle, symbolDiamond, symbolCross];

function renderMarks(layer: SVGGElement, channel: Channel) {
  const shape = symbol<number>()
    .type(i => channel === 'Shape' ? shapes[i] : symbolCircle)
    .size(i => channel === 'Size (area)' ? 100 + 155 * i : channel === 'X position' || channel === 'Y position' ? 100 : channel === 'Shape' ? 780 : 480);

  select(layer).selectAll<SVGPathElement, number>('path')
    .data(steps).join('path')
    .attr('d', i => channel === 'Length' ? `M0,-7h${10 + 9*i}v14H0Z` : shape(i))
    .attr('transform', i => {
      const x = channel === 'X position' ? 22 + 8*i + 13*i*i : channel === 'Y position' ? 170 : 24 + 66*i;
      const y = channel === 'Y position' ? 112 - 24*i : 30;
      return `translate(${x},${y})`;
    })
    .attr('fill', i => {
      if (channel === 'Hue') return hsl(72*i, 0.7, 0.46).formatHex();
      if (channel === 'Lightness') return hsl(210, 0, 0.14 + 0.17*i).formatHex();
      if (channel === 'Saturation') return hsl(210, i/4, 0.5).formatHex();
      return '#333';
    });
}

function ChannelPanel({ channel }: { channel: Channel }) {
  const layer = useRef<SVGGElement>(null);
  useEffect(() => {
    if (layer.current) renderMarks(layer.current, channel);
  }, [channel]);
  return <figure className="border border-gray-400 rounded p-3">
    <figcaption>{channel}</figcaption>
    <svg viewBox={channel === 'Y position' ? '0 0 340 128' : '0 0 340 64'} className="w-full" role="img" aria-label={channel}>
      <g ref={layer} />
    </svg>
  </figure>;
}

export function LabeledMarksAndChannels() {
  return <main className="grid sm:grid-cols-2 gap-3 p-3 h-full overflow-auto content-start">
    {channels.map(channel => <ChannelPanel key={channel} channel={channel} />)}
  </main>;
}
