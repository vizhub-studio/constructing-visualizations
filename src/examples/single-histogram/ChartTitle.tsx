import { margin, title, titleFontSize } from './config';

export function ChartTitle({ width }: { width: number }) {
  return (
    <text
      className="title"
      x={width / 2}
      y={margin.top / 2}
      textAnchor="middle"
      fontSize={titleFontSize}
    >
      {title}
    </text>
  );
}
