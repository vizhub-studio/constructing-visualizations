import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { layout } from './layout';
import { channels } from './channels';
import { datasets } from './datasets';
import type { DatasetId } from './datasets';
import { itemCount } from './config';
import { Controls } from './Controls';
import { Header } from './Header';
import { ChannelRow } from './ChannelRow';

const ariaLabel =
  'Eight values drawn four ways, with position, length, area and ' +
  'lightness, to compare how accurately each channel can be read';

export function VisualEncodingLaboratory() {
  const { ref, dimensions } = useDimensions();
  const [datasetId, setDatasetId] = useState<DatasetId>('spread');
  const [showValues, setShowValues] = useState(false);
  const measured = dimensions && {
    width: Math.max(400, dimensions.width),
    height: Math.max(330, dimensions.height),
  };
  const size = measured && layout(measured, itemCount, channels.length);
  const { values } = datasets[datasetId];
  const controls = { datasetId, setDatasetId, showValues, setShowValues };

  return (
    <div ref={ref} className="relative w-full h-full overflow-auto">
      <Controls {...controls} />
      <svg
        className="absolute inset-0 min-w-[400px] min-h-[330px] w-full h-full"
        role="img"
        aria-label={ariaLabel}
      >
        {size && (
          <>
            <Header values={values} showValues={showValues} {...size} />
            {channels.map((channel, row) => (
              <ChannelRow
                key={channel.id}
                {...{ channel, row, values, ...size }}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
