import { useDimensions } from './useDimensions';
import { useExplorerScatter } from './useExplorerScatter';
import { ExplorerHeader } from './ExplorerHeader';
import { DataStatus } from './DataStatus';
import { Marks } from './Marks';
import { VoronoiOverlay } from './VoronoiOverlay';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { TooltipLayer } from './TooltipLayer';

// The explorer: a header of encoding menus plus the color legend, over a
// responsive scatter plot. It hands the rows and scales to the layers; all
// semantic state (data, hover, encodings) travels through context instead.
export function Explorer() {
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  const { data, error, filteredData, scales, ariaLabel, axisLabels } =
    useExplorerScatter(dimensions);

  return (
    <div className="flex flex-col w-full h-full">
      <ExplorerHeader />
      <div ref={divRef} className="relative flex-1 min-h-0">
        <DataStatus data={data} error={error} />
        <svg
          className="absolute inset-0 w-full h-full"
          role="group"
          aria-label={ariaLabel}
        >
          {filteredData && scales && width > 0 && height > 0 && (
            <>
              <Marks data={filteredData} scales={scales} />
              <VoronoiOverlay
                data={filteredData}
                scales={scales}
                {...dimensions}
              />
              <Axes scales={scales} height={height} />
              <Labels {...dimensions} {...axisLabels} />
            </>
          )}
        </svg>
        {filteredData && <TooltipLayer data={filteredData} />}
      </div>
    </div>
  );
}
