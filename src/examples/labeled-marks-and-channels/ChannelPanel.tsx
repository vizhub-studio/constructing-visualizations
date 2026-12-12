import { useEffect, useRef } from 'react';
import type { Channel } from './channelConfig';
import { renderMarks } from './renderMarks';

export function ChannelPanel({ channel }: { channel: Channel }) {
  const layer = useRef<SVGGElement>(null);
  useEffect(() => {
    if (layer.current) renderMarks(layer.current, channel);
  }, [channel]);
  return (
    <figure className="border border-gray-400 rounded p-3 flex flex-col">
      <figcaption>{channel}</figcaption>
      <svg
        viewBox={channel === 'Y position' ? '0 0 400 164' : '0 0 400 76'}
        className="w-full flex-1 min-h-0"
        role="img"
        aria-label={channel}
      >
        <g ref={layer} />
      </svg>
    </figure>
  );
}
