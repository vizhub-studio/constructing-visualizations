import { useState } from 'react';
import { original, alternative } from './data';
import { matrices, type Vision } from './matrices';
import { VisionPanel } from './VisionPanel';

export function ColorVisionSimulation() {
  const [redundant, setRedundant] = useState(false);
  const [alternate, setAlternate] = useState(false);
  const palette = alternate ? alternative : original;
  const visions = Object.keys(matrices) as Vision[];
  return (
    <main className="h-full overflow-auto p-3 space-y-2">
      <label className="flex gap-2 items-center">
        <input
          type="checkbox"
          checked={alternate}
          onChange={(e) => setAlternate(e.target.checked)}
        />
        Alternative palette
      </label>
      <label className="flex gap-2 items-center">
        <input
          type="checkbox"
          checked={redundant}
          onChange={(e) => setRedundant(e.target.checked)}
        />
        Distinct shapes
      </label>
      <div className="grid sm:grid-cols-2 gap-2">
        {visions.map((vision) => (
          <VisionPanel key={vision} {...{ vision, palette, redundant }} />
        ))}
      </div>
      <p className="text-xs">
        Machado et al. (2009), full-severity approximation. Simulation does not
        represent every individual’s experience.
      </p>
    </main>
  );
}
