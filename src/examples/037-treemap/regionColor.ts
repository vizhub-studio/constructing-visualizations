import { scaleOrdinal } from 'd3-scale';

const palette = [
  '#4c78a8',
  '#f58518',
  '#54a24b',
  '#e45756',
  '#b279a2',
  '#72b7b2',
];

export const regionColor = (regions: Iterable<string>) =>
  scaleOrdinal<string, string>()
    .domain([...regions].sort())
    .range(palette);
