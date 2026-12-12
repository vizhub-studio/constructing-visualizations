import { useMemo, useState } from 'react';
import { defaultMeasureKey, getMeasure } from './measures';

export function useMeasureState() {
  const [measureKey, setMeasureKey] = useState(defaultMeasureKey);
  const measure = useMemo(() => getMeasure(measureKey), [measureKey]);
  return { measureKey, setMeasureKey, measure };
}
