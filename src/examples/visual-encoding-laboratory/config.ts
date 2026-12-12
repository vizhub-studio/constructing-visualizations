export const valueDomain: [number, number] = [0, 100];
export const itemCount = 8;

export const margin = { top: 70, right: 20, bottom: 20, left: 90 };
export const markPadding = 8;
export const dotRadius = 6;
export const barFraction = 0.5;
export const markColor = '#4E79A7';

export const fontSize = 13;
export const letterY = -34;
export const valueY = -14;
export const rowLabelGap = 12;

export const itemLabel = (index: number) =>
  String.fromCharCode('A'.charCodeAt(0) + index);
