// Timing ported from histogram.js in
// https://vizhub.com/curran/multidimensional-filtering
export const enterDuration = 750;
export const enterStagger = 40;
export const updateDuration = 70;
// One named transition per rect, so a new update interrupts the previous one.
export const transitionName = 'bins';

export interface MotionTiming {
  enterDuration: number;
  enterStagger: number;
  updateDuration: number;
}

export const standardMotion: MotionTiming = {
  enterDuration,
  enterStagger,
  updateDuration,
};

// null means render final geometry immediately (prefers-reduced-motion).
export const motionTiming = (reducedMotion: boolean): MotionTiming | null =>
  reducedMotion ? null : standardMotion;

export const enterDelay = (index: number, timing: MotionTiming) =>
  index * timing.enterStagger;

// Time until the last entering bin finishes growing.
export const settleTime = (binCount: number, timing: MotionTiming | null) =>
  timing
    ? timing.enterDuration + Math.max(0, binCount - 1) * timing.enterStagger
    : 0;

// Bins are keyed by their boundaries, which depend only on the full data.
export const binKey = (bin: { x0?: number; x1?: number }) =>
  bin.x0 + ':' + bin.x1;
