import { usePenguinsDataset } from './usePenguinsDataset';
import { useDimensions } from './useDimensions';
import { useBins } from './useBins';
import { useScales } from './useScales';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { DataStatus } from './DataStatus';

// The same body-mass histogram as example 019, without controls, hovering,
// tooltips, or animation. The essential steps are: load, bin, scale, draw.
export function BasicHistogram() {
  const { data, error } = usePenguinsDataset();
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
