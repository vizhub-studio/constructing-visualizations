import { margin } from './plotStyle';

interface Props {
  label: string;
  width: number;
  height: number;
}

export function HistogramLabels({ label, width, height }: Props) {
  const centerY = (height + margin.top - margin.bottom) / 2;
  return (
    <>
      <text
        x={(margin.left + width - margin.right) / 2}
        y={height - 5}
        fontSize={14}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        transform={`translate(14,${centerY}) rotate(-90)`}
        fontSize={14}
        textAnchor="middle"
      >
        Count
      </text>
    </>
  );
}
