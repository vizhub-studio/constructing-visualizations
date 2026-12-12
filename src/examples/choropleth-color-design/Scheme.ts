export interface Swatch {
  color: string;
  label: string;
}

export interface Scheme {
  color: (value: number) => string;
  legend: Swatch[];
}
