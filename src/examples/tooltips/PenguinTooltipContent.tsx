import type { PenguinRow } from './PenguinRow';

const numberFormat = new Intl.NumberFormat('en-US');

export function PenguinTooltipContent({ row }: { row: PenguinRow }) {
  return (
    <>
      <div className="font-medium">{row.species}</div>
      <div>Bill length: {row.bill_length_mm} mm</div>
      <div>Bill depth: {row.bill_depth_mm} mm</div>
      {Number.isFinite(row.body_mass_g) && (
        <div>Body mass: {numberFormat.format(row.body_mass_g)} g</div>
      )}
    </>
  );
}
