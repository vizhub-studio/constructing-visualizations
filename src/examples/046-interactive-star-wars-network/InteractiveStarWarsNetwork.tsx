import { useEffect, useMemo, useRef } from 'react';
import { runNetwork } from './runNetwork';
import { episodeGraph } from './starWarsNetwork';
import { useDimensions } from './useDimensions';
import { useStarWarsDataset } from './useStarWarsDataset';
import { NetworkCredit } from './NetworkCredit';

export function InteractiveStarWarsNetwork() {
  const { data, error } = useStarWarsDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const reset = useRef<() => void>(() => {});
  const graph = useMemo(
    () => (data ? episodeGraph(data.characters, data.interactions) : null),
    [data],
  );
  useEffect(() => {
    if (!graph || !layer.current || width < 100 || height < 100) return;
    const running = runNetwork(layer.current, graph, width, height);
    reset.current = running.reset;
    return () => {
      reset.current = () => {};
      running.dispose();
    };
  }, [graph, width, height]);
  if (error) return <p role="alert">{error}</p>;
  return (
    <main className="flex flex-col w-full h-full">
      <button onClick={() => reset.current()}>Reset view</button>
      {graph && graph.problems.length > 0 && (
        <p role="alert">{graph.problems.join('; ')}</p>
      )}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          width={width}
          height={height}
          role="group"
          aria-label="Interactive Star Wars Episode IV character network"
        >
          <g ref={layer} />
        </svg>
      </div>
      <NetworkCredit />
    </main>
  );
}
