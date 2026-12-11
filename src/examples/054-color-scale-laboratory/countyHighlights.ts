import { bisector } from 'd3-array';
import { select } from 'd3-selection';
import { nonHighlightedColor } from './config';
import { countyId, type CountyFeature } from './geo';
import type { HighlightEntry, Interval } from './types';

const bisect = bisector((entry: HighlightEntry) => entry.value);

const paint = (entry: HighlightEntry, lo: number, hi: number) => {
  const { value, color, element } = entry;
  const highlighted = value >= lo && value <= hi;
  element.setAttribute('fill', highlighted ? color : nonHighlightedColor);
};

// Pair every rate with its county path and base color, sorted so a brush move
// can find just the values between the old and new edges.
export function buildHighlights(
  layer: SVGGElement,
  lookup: Map<string, number>,
  fillColors: Map<string, string>,
) {
  const entries: HighlightEntry[] = [];
  select(layer)
    .selectAll<SVGPathElement, CountyFeature>('path')
    .each(function (feature) {
      const id = countyId(feature);
      const value = lookup.get(id);
      const color = fillColors.get(id);
      if (value !== undefined && color !== undefined)
        entries.push({ value, color, element: this });
    });
  return entries.sort((a, b) => a.value - b.value);
}

export function renderHighlights(
  entries: HighlightEntry[],
  previous: Interval | null,
  next: Interval | null,
) {
  const [plo, phi] = previous ?? [-Infinity, Infinity];
  const [nlo, nhi] = next ?? [-Infinity, Infinity];
  const leftA = bisect.left(entries, Math.min(plo, nlo));
  const leftB = bisect.left(entries, Math.max(plo, nlo));
  for (let i = leftA; i < leftB; i++) paint(entries[i], nlo, nhi);
  const rightA = bisect.right(entries, Math.min(phi, nhi));
  const rightB = bisect.right(entries, Math.max(phi, nhi));
  for (let i = rightA; i < rightB; i++) paint(entries[i], nlo, nhi);
}
