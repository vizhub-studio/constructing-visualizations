export const enterDuration = 750;
export const enterStagger = 40;
export const updateDuration = 70;
export const transitionName = 'bins';
export const standardMotion = {
    enterDuration,
    enterStagger,
    updateDuration,
};
export const motionTiming = (reducedMotion) => reducedMotion ? null : standardMotion;
export const enterDelay = (index, timing) => index * timing.enterStagger;
export const binKey = (bin) => bin.x0 + ':' + bin.x1;
