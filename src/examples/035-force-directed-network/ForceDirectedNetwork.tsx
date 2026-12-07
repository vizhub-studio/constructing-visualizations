import { useEffect, useMemo, useRef } from 'react';
import { runNetwork } from './runNetwork';
import { episodeGraph, episodeLabel } from './starWarsNetwork';
import { useDimensions } from './useDimensions';
import { useStarWarsDataset } from './useStarWarsDataset';

export function ForceDirectedNetwork() {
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
        <p role="alert" className="px-2 text-xs">
          {graph.problems.join('; ')}
        </p>
      )}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          width={width}
          height={height}
          role="img"
          aria-label={`Force-directed network of ${episodeLabel} character interactions`}
        >
          <g ref={layer} />
        </svg>
      </div>
      <footer className="credit px-2 pb-1 text-xs">
        Data: Evelina Gabasova, <em>Star Wars social network</em> (2016),
        v1.0.1,{' '}
        <a href="https://doi.org/10.5281/zenodo.1411479">
          DOI 10.5281/zenodo.1411479
        </a>
        , <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>;
        adapted from JSON to CSV and filtered to {episodeLabel} by Constructing
        Visualizations.
      </footer>
    </main>
  );
}
