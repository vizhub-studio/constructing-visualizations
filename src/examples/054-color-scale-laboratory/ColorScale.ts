export interface LegendModel {
  colors: string[];
  edges: number[];
}

export interface ColorScale {
  color: (value: number) => string;
  legend: LegendModel;
}
