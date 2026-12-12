import { bothSexes, totalArea } from './census.ts';

export type GroupingKey = 'sex' | 'residence';
export type Measure = 'count' | 'share';

export interface Grouping {
  key: GroupingKey;
  label: string;
  groups: string[];
  area: (group: string) => string;
  sex: (group: string) => string;
}

export const groupings: Grouping[] = [
  {
    key: 'sex',
    label: 'Sex, all residences',
    groups: ['Male', 'Female'],
    area: () => totalArea,
    sex: (group) => group,
  },
  {
    key: 'residence',
    label: 'Residence, both sexes',
    groups: ['Urban', 'Rural'],
    area: (group) => group,
    sex: () => bothSexes,
  },
];
