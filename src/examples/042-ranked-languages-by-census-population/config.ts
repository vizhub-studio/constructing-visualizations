import { census } from './languageCensus';

export const title =
  `Population by language, ${census.country} census ${census.year}`;
export const titleFontSize = 20;
export const axisLabelFontSize = 14;
export const noteFontSize = 12;
export const xAxisLabelOffset = 40;
export const top = 60,
  bottom = 60,
  right = 72,
  left = 210;
export const formatCount = (value: number) => value.toLocaleString('en-US');
