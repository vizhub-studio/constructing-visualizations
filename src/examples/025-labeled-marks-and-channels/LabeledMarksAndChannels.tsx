import { channels } from './channelConfig';
import { ChannelPanel } from './ChannelPanel';

export function LabeledMarksAndChannels() {
  return <main className="grid sm:grid-cols-2 gap-3 p-3 h-full
    overflow-auto content-start">
    {channels.map(channel => <ChannelPanel key={channel} channel={channel} />)}
  </main>;
}
