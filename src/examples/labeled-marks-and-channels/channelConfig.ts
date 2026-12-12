export const channels = [
  'X position',
  'Y position',
  'Size (area)',
  'Length',
  'Shape',
  'Hue',
  'Lightness',
  'Saturation',
] as const;
export type Channel = (typeof channels)[number];
