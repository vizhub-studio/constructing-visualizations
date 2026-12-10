import { Axes } from './Axes';
import { Labels } from './Labels';
import { Marks } from './Marks';
import type { HistogramBin } from './renderMarks';
import { useDimensions } from './useDimensions';
import { useHistogramScales } from './useHistogramScales';

interface HistogramProps {
  title: string;
  xAxisLabel: string;
  bins: HistogramBin[];
  yMax: number;
}

// The same chart is reused for each measurement, with independent x domains.
export function Histogram({ title, xAxisLabel, bins, yMax }: HistogramProps) {
  const { ref: containerRef, dimensions: size } = useDimensions();
  const scales = useHistogramScales(bins, yMax, size);

  return (
    <div ref={containerRef} className="relative h-full min-h-[310px] w-full">
      <svg
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={title + ' histogram of Palmer Penguins measurements'}
      >
        {size && scales ? (
          <>
            <Marks bins={bins} scales={scales} />
            <Axes scales={scales} width={size.width} height={size.height} />
            <Labels
              title={title}
              xAxisLabel={xAxisLabel}
              width={size.width}
              height={size.height}
            />
          </>
        ) : size && bins.length === 0 ? (
          <text x={size.width / 2} y={size.height / 2} textAnchor="middle" fontSize={14}>
            No valid measurements
          </text>
        ) : null}
      </svg>
    </div>
  );
}
