import { margin } from './config';

interface Props {
  title: string;
  xAxisLabel: string;
  width: number;
  height: number;
}

export function Labels({ title, xAxisLabel, width, height }: Props) {
  const plotHeight = height - margin.top - margin.bottom;
  const centerY = margin.top + plotHeight / 2;
  return (
    <>
      <text x={width / 2} y={margin.top / 2} textAnchor="middle" fontSize={18}>
        {title}
      </text>
      <text x={width / 2} y={height - 14} textAnchor="middle" fontSize={13}>
        {xAxisLabel}
      </text>
      <text
        transform={`translate(${margin.left - 38}, ${centerY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={13}
      >
        Count
      </text>
    </>
  );
}
