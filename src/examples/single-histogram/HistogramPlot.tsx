import { Axes } from './Axes';
import { Bars } from './Bars';
import { Labels } from './Labels';
import { attributeLabel } from './NumericAttribute';
import type { HistogramBin } from './binAccessors';
import type { HistogramControls } from './useHistogramControls';
import type { Scales } from './useScales';

interface Props {
  controls: HistogramControls;
  bins: HistogramBin[] | null;
  scales: Scales | null;
  size: { width: number; height: number };
}

export function HistogramPlot({ controls, bins, scales, size }: Props) {
  const { width, height } = size;
  const { attribute, hoveredBin, setHoveredBin } = controls;
  const label = attributeLabel(attribute);
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      role="group"
      aria-label={`Histogram of ${label} for Palmer Penguins`}
    >
      {bins && scales && width > 0 && height > 0 && (
        <>
          <Bars
            bins={bins}
            xScale={scales.xScale}
            yScale={scales.yScale}
            hoveredBin={hoveredBin}
            onHoverBin={setHoveredBin}
          />
          <Axes
            xScale={scales.xScale}
            yScale={scales.yScale}
            height={height}
            xTickFormat={attribute.format}
          />
          <Labels width={width} height={height} xLabel={label} />
        </>
      )}
    </svg>
  );
}
