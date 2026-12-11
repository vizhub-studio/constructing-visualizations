export type DatasetId = 'spread' | 'close' | 'outlier';

export interface Dataset {
  label: string;
  values: number[];
}

export const datasetIds: DatasetId[] = ['spread', 'close', 'outlier'];

export const datasets: Record<DatasetId, Dataset> = {
  spread: {
    label: 'Evenly spread',
    values: [12, 25, 38, 50, 62, 75, 88, 100],
  },
  close: {
    label: 'Close together',
    values: [48, 50, 52, 49, 51, 53, 50, 52],
  },
  outlier: {
    label: 'One outlier',
    values: [20, 22, 25, 21, 23, 24, 22, 95],
  },
};
