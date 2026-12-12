import { hcl } from 'd3-color';
const angles = [0, 72, 144, 216, 288];
const luminance = 70;
let chroma = 100;
while (!angles.every((h) => hcl(h, chroma, luminance).displayable()))
  chroma -= 1;
export const hues = angles.map((h) => hcl(h, chroma, luminance));
export function markArea(channel: string, i: number) {
  if (channel === 'Size (area)') return 150 + 230 * i;
  if (channel === 'X position' || channel === 'Y position') return 150;
  if (channel === 'Shape') return 1170;
  return 720;
}
