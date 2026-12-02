import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { symbol, symbolCircle, symbolSquare, symbolTriangle, symbolDiamond, symbolCross } from 'd3-shape';
import { hsl } from 'd3-color';
import { hues, markArea } from './channels';

const channels = ['X position', 'Y position', 'Size (area)', 'Length', 'Shape', 'Hue', 'Lightness', 'Saturation'] as const;
type Channel = typeof channels[number];
const steps = [0, 1, 2, 3, 4];
const shapes = [symbolCircle, symbolSquare, symbolTriangle, symbolDiamond, symbolCross];

function renderMarks(layer: SVGGElement, channel: Channel) {
  const shape = symbol<number>()
    .type(i => channel === 'Shape' ? shapes[i] : symbolCircle)
    .size(i => markArea(channel, i));

  select(layer).selectAll<SVGPathElement, number>('path')
    .data(steps).join('path')
    .attr('d', i => channel === 'Length' ? `M0,-10h${10 + 9*i}v20H0Z` : shape(i))
    .attr('transform', i => {
      const x = channel === 'X position' ? 30 + 10*i + 15*i*i : channel === 'Y position' ? 200 : 32 + 76*i;
      const y = channel === 'Y position' ? 144 - 30*i : 38;
      return `translate(${x},${y})`;
    })
    .attr('fill', i => {
      if (channel === 'Hue') return hues[i].formatHex();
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
    <svg viewBox={channel === 'Y position' ? '0 0 400 164' : '0 0 400 76'} className="w-full" role="img" aria-label={channel}>
      <g ref={layer} />
    </svg>
  </figure>;
}

export function LabeledMarksAndChannels() {
  return <main className="grid sm:grid-cols-2 gap-3 p-3 h-full overflow-auto content-start">
    {channels.map(channel => <ChannelPanel key={channel} channel={channel} />)}
  </main>;
}
