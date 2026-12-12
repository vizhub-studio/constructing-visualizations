import { GroupLegend } from './GroupLegend.tsx';
import { EncodingMenu } from './EncodingMenu.tsx';
import { groupings, type GroupingKey, type Measure } from './groupings.ts';

interface Props {
  groupingKey: GroupingKey;
  setGroupingKey: (key: GroupingKey) => void;
  measure: Measure;
  setMeasure: (measure: Measure) => void;
  grouping: (typeof groupings)[number];
  color: (group: string) => string;
}

export function Controls({
  groupingKey,
  setGroupingKey,
  measure,
  setMeasure,
  grouping,
  color,
}: Props) {
  return (
    <header
      className="flex flex-wrap items-center gap-6 px-4 py-3
        border-b border-gray-200"
    >
      <EncodingMenu
        label="Group by"
        value={groupingKey}
        options={groupings}
        onChange={(key) => setGroupingKey(key as GroupingKey)}
      />
      <EncodingMenu
        label="Measure"
        value={measure}
        options={[
          { key: 'count', label: 'Counts' },
          { key: 'share', label: 'Shares of group total' },
        ]}
        onChange={(key) => setMeasure(key as Measure)}
      />
      <GroupLegend groups={grouping.groups} color={color} />
    </header>
  );
}
