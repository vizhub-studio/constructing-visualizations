import { channels } from './channelConfig';
import { ChannelPanel } from './ChannelPanel';

export function LabeledMarksAndChannels() {
  return (
    <main className="h-full overflow-auto">
      <div className="grid sm:grid-cols-2 gap-2 p-2">
        {channels.map((channel) => (
          <ChannelPanel key={channel} channel={channel} />
        ))}
      </div>
    </main>
  );
}
