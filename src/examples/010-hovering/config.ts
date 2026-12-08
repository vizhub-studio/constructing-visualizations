import type { CircleDataPoint } from './renderCircles';

// Ten points in the coordinates of a 960 by 500 drawing, each with an ID
// that the hover state refers to.
export const data: CircleDataPoint[] = [
  { id: 0, x: 132, y: 391 },
  { id: 1, x: 330, y: 349 },
  { id: 2, x: 410, y: 192 },
  { id: 3, x: 527, y: 257 },
  { id: 4, x: 688, y: 119 },
  { id: 5, x: 878, y: 55 },
  { id: 6, x: 210, y: 120 },
  { id: 7, x: 560, y: 420 },
  { id: 8, x: 760, y: 330 },
  { id: 9, x: 880, y: 430 },
];

export const ORIGINAL_WIDTH = 960;
export const ORIGINAL_HEIGHT = 500;
