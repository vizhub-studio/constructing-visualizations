import { useState } from 'react';
import { ColorLegend } from './ColorLegend';
import { series } from './config';

export function useActiveSeries() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = hovered ?? focused;
  const legend = (
    <ColorLegend
      series={series}
      {...{ active }}
      onHover={setHovered}
      onFocus={setFocused}
    />
  );
  return { active, legend };
}
