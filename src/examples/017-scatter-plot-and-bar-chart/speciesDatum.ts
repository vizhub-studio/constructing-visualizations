// One aggregated bar: a species and the value for the selected measure. The
// accessors describe how each datum maps onto the visual channels, so the bar
// scales, bars, and colors all agree on the same mapping.
export interface SpeciesDatum {
  species: string;
  value: number;
}

export const barXValue = (datum: SpeciesDatum) => datum.species;
export const barYValue = (datum: SpeciesDatum) => datum.value;
export const barColorValue = (datum: SpeciesDatum) => datum.species;
