import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useDimensions } from './useDimensions';
import { useBins } from './useBins';
import { useScales } from './useScales';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

// A static body-mass histogram. The essential steps are: load, bin, scale,
// and draw. Controls and interaction come in the next lesson.
export function BasicHistogram() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const { ref: containerRef, dimensions: size } = useDimensions();
  const bins = useBins(data);
  const scales = useScales(bins, size.width, size.height);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Histogram of Palmer Penguins body mass"
      >
        {bins && scales && (
          <>
            <Marks bins={bins} scales={scales} />
            <Axes scales={scales} height={size.height} />
            <Labels width={size.width} height={size.height} />
          </>
        )}
      </svg>
    </div>
  );
}
