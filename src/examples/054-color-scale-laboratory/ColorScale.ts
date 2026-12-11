// Every color scale is n colors separated by n - 1 thresholds. That one shape
// is enough to color the map and to draw the bands behind the histogram.
export interface ColorScale {
  color: (value: number) => string;
  colors: string[];
  thresholds: number[];
}

export interface ColorBand {
  x0: number;
  x1: number;
  color: string;
}
