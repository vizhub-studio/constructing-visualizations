import { useDimensions } from './useDimensions';
import { useEncodingState } from './useEncodingState';
import { useMenuScatter } from './useMenuScatter';
import { scatterAriaLabel } from './columns';
import { EncodingMenus } from './EncodingMenus';
import { DataStatus } from './DataStatus';
import { Marks } from './Marks';
import { Axes } from './Axes';
import { Labels } from './Labels';

export function ScatterPlotWithMenus() {
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;
  // The two menus drive which columns are mapped to the x and y axes.
  const encoding = useEncodingState();
  const { xColumn, yColumn } = encoding;
  const { data, error, filteredData, scales } = useMenuScatter({
    ...dimensions,
    xColumn,
    yColumn,
  });
  const values = { xValue: xColumn.accessor, yValue: yColumn.accessor };

  return (
    <div className="flex flex-col w-full h-full">
      <EncodingMenus {...encoding} />
      <div ref={divRef} className="relative flex-1 min-h-0">
        <DataStatus data={data} error={error} />
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={scatterAriaLabel(xColumn, yColumn)}
        >
          {filteredData && scales && width > 0 && height > 0 && (
            <>
              <Marks data={filteredData} scales={scales} {...values} />
              <Axes scales={scales} height={height} />
              <Labels
                {...{ width, height }}
                xAxisLabel={xColumn.label}
                yAxisLabel={yColumn.label}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
