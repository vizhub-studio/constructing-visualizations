import { rgb } from 'd3-color';

// Mix a color toward white: amount 0 keeps it, amount 1 gives white.
export function tint(color: string, amount: number) {
  const { r, g, b } = rgb(color);
  const mix = (channel: number) => channel + (255 - channel) * amount;
  return rgb(mix(r), mix(g), mix(b)).formatHex();
}
