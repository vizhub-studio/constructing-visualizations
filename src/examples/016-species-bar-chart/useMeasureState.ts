import { useMemo, useState } from 'react';
import { defaultMeasureKey, getMeasure } from './measures';

// The menu state: which measure key is selected, and the measure it selects.
export function useMeasureState() {
  const [measureKey, setMeasureKey] = useState(defaultMeasureKey);
  const measure = useMemo(() => getMeasure(measureKey), [measureKey]);
  return { measureKey, setMeasureKey, measure };
}
