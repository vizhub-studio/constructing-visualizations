import { useMemo, useState } from 'react';
import { CountyMap } from './CountyMap';
import { createColorScale } from './createColorScale';
import { defaultChoice, title } from './config';
import { ScaleMenu } from './ScaleMenu';
import type { Interval } from './types';
import { useRates } from './useRates';
import { ValueHistogram } from './ValueHistogram';

export function ColorScaleLaboratory() {
  const { error, lookup, values } = useRates();
  const [choice, setChoice] = useState(defaultChoice);
  const [brushed, setBrushed] = useState<Interval | null>(null);
  const colorScale = useMemo(
    () => (values?.length ? createColorScale(values, choice) : null),
    [values, choice],
  );

  return (
    <main className="flex flex-col w-full h-full">
      <h1 className="text-center text-xl pt-2">{title}</h1>
      <ScaleMenu choice={choice} onChange={setChoice} />
      {error && <p role="alert">{error}</p>}
      {!values && !error && <p role="status">Loading unemployment rates…</p>}
      {values?.length === 0 && !error && (
        <p role="status">No unemployment rates for this year.</p>
      )}
      <CountyMap lookup={lookup} colorScale={colorScale} brushed={brushed} />
      {values && colorScale && (
        <ValueHistogram
          values={values}
          colorScale={colorScale}
          brushed={brushed}
          onChange={setBrushed}
        />
      )}
    </main>
  );
}
