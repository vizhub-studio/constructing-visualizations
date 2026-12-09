// Converts a point from an SVG element's own coordinates to viewport
// coordinates, which are what `position: fixed` expects. getScreenCTM is the
// matrix from the SVG's user space to the viewport; it is null while the SVG
// is not rendered.
export function toViewportPoint(svg: SVGSVGElement, x: number, y: number) {
  const screenCTM = svg.getScreenCTM();
  if (!screenCTM) return null;
  const point = new DOMPoint(x, y).matrixTransform(screenCTM);
  return { x: point.x, y: point.y };
}
