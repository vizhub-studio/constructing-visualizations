export function toViewportPoint(svg: SVGSVGElement, x: number, y: number) {
  const screenCTM = svg.getScreenCTM();
  if (!screenCTM) return null;
  const point = new DOMPoint(x, y).matrixTransform(screenCTM);
  return { x: point.x, y: point.y };
}
