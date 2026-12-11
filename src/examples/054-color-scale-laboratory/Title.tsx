import { margin, title, titleFontSize } from './config';

export function Title() {
  return (
    <text
      x={margin.left}
      y={margin.top - 16}
      fontSize={titleFontSize}
      fontFamily="sans-serif"
    >
      {title}
    </text>
  );
}
