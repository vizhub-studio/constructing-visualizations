export type DateRange = [number, number];

export interface Incident {
  raw: Record<string, string>;
  date: number | null;
  total: number | null;
  coordinates: [number, number] | null;
}

export interface MonthBin {
  start: number;
  end: number;
  total: number;
}
