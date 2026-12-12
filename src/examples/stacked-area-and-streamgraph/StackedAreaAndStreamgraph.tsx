import { useState } from 'react';
import { StreamToggle } from './StreamToggle';
import { ActivityPanel } from './ActivityPanel';

export function StackedAreaAndStreamgraph() {
  const [stream, setStream] = useState(false);
  return (
    <main className="w-full h-full flex flex-col">
      <StreamToggle stream={stream} onChange={setStream} />
      <ActivityPanel stream={stream} />
    </main>
  );
}
