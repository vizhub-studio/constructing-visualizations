import { left, right, top, bottom } from './config';

export function RateLabels({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  const centerY = (top + height - bottom) / 2;
  return (
    <>
      <text
        x={(left + width - right) / 2}
        y={height - 5}
        textAnchor="middle"
        fontSize={14}
      >
        Date
      </text>
      <text
        transform={`translate(14,${centerY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={14}
      >
        Rate (%)
      </text>
    </>
  );
}
