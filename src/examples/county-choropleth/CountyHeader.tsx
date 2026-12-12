import { ticks, color, missing } from './color';
import { ColorLegend } from './ColorLegend';

export function CountyHeader() {
  return (
    <>
      <svg
        className="w-full shrink-0"
        height={45}
        viewBox="0 0 600 45"
        aria-hidden="true"
      >
        <text
          className="title"
          x="50%"
          y={30}
          textAnchor="middle"
          fontSize={20}
        >
          County median household income, ACS 2019–2023
        </text>
      </svg>
      <ColorLegend ticks={ticks} color={color} missing={missing} />
    </>
  );
}
