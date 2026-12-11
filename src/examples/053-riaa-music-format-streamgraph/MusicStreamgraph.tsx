import { useMemo, useState } from 'react';
import { useDimensions } from './useDimensions';
import { useRevenueDataset } from './useRevenueDataset';
import { prepareMusic } from './musicModel';
import { MusicPlot } from './MusicPlot';
import { MusicLegend } from './MusicLegend';

export function MusicStreamgraph() {
  const { data, error } = useRevenueDataset();
  const { ref, dimensions } = useDimensions();
  const [active, setActive] = useState<string | null>(null);
  const model = useMemo(() => {
    try {
      return data && prepareMusic(data);
    } catch {
      return null;
    }
  }, [data]);
  return (
    <main className="h-full w-full overflow-y-auto p-3">
      <h2 className="font-semibold">U.S. recorded music revenue by format</h2>
      <p className="text-sm">1973–2019 · Inflation-adjusted U.S. dollars · RIAA</p>
      {error || (data && !model) ? (
        <p role="alert">Could not load the RIAA CSV. Run the dataset downloader.</p>
      ) : !data ? (
        <p role="status">Loading historical music revenue…</p>
      ) : null}
      <div ref={ref} className="h-[clamp(260px,52vh,550px)] w-full">
        {model && dimensions && dimensions.width >= 120 && (
          <MusicPlot {...{ model, dimensions, active }} />
        )}
      </div>
      {model && <MusicLegend model={model} active={active} onChange={setActive} />}
    </main>
  );
}
