import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { useColorLab } from './useColorLab';
import { layout } from './layout';
import { DataStatus } from './DataStatus';
import { ScaleMenu } from './ScaleMenu';
import { Title } from './Title';
import { Strip } from './Strip';
import { Legend } from './Legend';
import { defaultClassCount } from './config';
import type { ScaleKind } from './scaleKinds';

const ariaLabel =
  'Strip of Palmer Penguins sorted by body mass, colored by a selectable ' +
  'color scale, with a legend of the color classes';

export function ColorScaleLaboratory() {
  const { ref: divRef, dimensions } = useDimensions();
  const [kind, setKind] = useState<ScaleKind>('sequential');
  const [classCount, setClassCount] = useState(defaultClassCount);
  const { data, error, filteredData, colorScale } = useColorLab(
    kind,
    classCount,
  );
  const size = dimensions && layout(dimensions);
  const menu = { kind, setKind, classCount, setClassCount };

  return (
    <div ref={divRef} className="relative w-full h-full">
      <DataStatus data={data} error={error} />
      <ScaleMenu {...menu} />
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label={ariaLabel}
      >
        <Title />
        {filteredData && colorScale && size && (
          <>
            <Strip data={filteredData} colorScale={colorScale} {...size} />
            <Legend legend={colorScale.legend} {...size} />
          </>
        )}
      </svg>
    </div>
  );
}
