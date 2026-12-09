// Brush styling. The selection rectangle marks the region of the scatter plot
// whose rows feed the bar chart.
export const brushFill = '#000000';
export const brushFillOpacity = 0.12;
export const brushStroke = '#666666';

// Brushing fires continuously while the pointer moves. Cap how often the
// selection reaches React state at this interval, so the bar chart recomputes
// at most ten times a second instead of on every mousemove.
export const brushThrottleInterval = 100;
