export const integerFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});
export const oneDecimalFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

// Counts are whole penguins, so the y axis offers only whole-number ticks.
export const countFormat = (value: number) => integerFormat.format(value);
