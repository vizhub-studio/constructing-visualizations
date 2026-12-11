import type { RenderCells } from './RenderCells';
import { renderArea } from './renderArea';
import { renderLength } from './renderLength';
import { renderLightness } from './renderLightness';
import { renderPosition } from './renderPosition';

export interface Channel {
  id: string;
  label: string;
  render: RenderCells;
}

export const channels: Channel[] = [
  { id: 'position', label: 'Position', render: renderPosition },
  { id: 'length', label: 'Length', render: renderLength },
  { id: 'area', label: 'Area', render: renderArea },
  { id: 'lightness', label: 'Lightness', render: renderLightness },
];
