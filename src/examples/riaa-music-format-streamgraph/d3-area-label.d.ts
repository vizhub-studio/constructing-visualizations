declare module 'd3-area-label' {
  import type { Area } from 'd3-shape';

  interface Placement {
    failed?: boolean;
    scale: number;
    toString(): string;
  }

  interface Label<Point> {
    (this: SVGTextElement, data: Point[]): Placement;
    minHeight(px: number): Label<Point>;
    padding(fraction: number): Label<Point>;
  }

  export function areaLabel<Point>(area: Area<Point>): Label<Point>;
}
