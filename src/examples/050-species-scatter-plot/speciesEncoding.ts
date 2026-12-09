import type { SymbolType } from 'd3-shape';
import { scaleOrdinal } from 'd3-scale';
import { symbol, symbolCircle, symbolSquare, symbolTriangle } from 'd3-shape';

export const species = ['Adelie', 'Chinstrap', 'Gentoo', 'Other'];
const color = scaleOrdinal<string, string>()
  .domain(species)
  .range(['#0072b2', '#d55e00', '#009e73', '#555555'])
  .unknown('#555555');
const shape = scaleOrdinal<string, SymbolType>()
  .domain(species)
  .range([symbolCircle, symbolSquare, symbolTriangle, symbolCircle])
  .unknown(symbolCircle);

export const speciesColor = (name: string) => color(name);
export const speciesPath = (name: string) =>
  symbol().type(shape(name)).size(34)();
