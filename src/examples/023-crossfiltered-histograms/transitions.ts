export const enterDuration = 750;
export const enterStagger = 40;
export const updateDuration = 70;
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

export const motionTiming = (reducedMotion: boolean): MotionTiming | null =>
  reducedMotion ? null : standardMotion;

export const enterDelay = (index: number, timing: MotionTiming) =>
  index * timing.enterStagger;

export const binKey = (bin: { x0?: number; x1?: number }) =>
  bin.x0 + ':' + bin.x1;
