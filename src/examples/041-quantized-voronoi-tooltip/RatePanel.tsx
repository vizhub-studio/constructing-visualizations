import { useQuantizedRates } from './useQuantizedRates';
import { QuantizedRatePlot } from './QuantizedRatePlot';
import { Output } from './Output';

export function RatePanel({
  active,
  cellSize,
  showOverlay,
}: {
  active: string | null;
  cellSize: number;
  showOverlay: boolean;
}) {
  const rates = useQuantizedRates(active, cellSize);
  const { ref, rows, scales, error, lookup } = rates;
  return (
    <>
      <Output sample={lookup.sample} />
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : (
          scales && (
            <QuantizedRatePlot
              {...rates}
              {...{ rows, scales, active, cellSize, showOverlay }}
            />
          )
        )}
      </div>
    </>
  );
}
