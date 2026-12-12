import { rgb } from 'd3-color';
import { matrices, type Vision } from './matrices.ts';

const linear = (value: number) => {
  const t = value / 255;
  return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
};
const encode = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return 255 * (t <= 0.0031308 ? 12.92 * t : 1.055 * t ** (1 / 2.4) - 0.055);
};

export function simulate(color: string, vision: Vision) {
  const { r, g, b } = rgb(color);
  const channels = [r, g, b].map(linear);
  const [red, green, blue] = matrices[vision].map((row) =>
    encode(row.reduce((sum, w, i) => sum + w * channels[i], 0)),
  );
  return rgb(red, green, blue).formatHex();
}
