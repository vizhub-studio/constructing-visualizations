// Calls fn at once, then at most once per window. Calls made inside a window
// are coalesced: the latest arguments run when the window closes. flush runs
// fn now with the final arguments; cancel drops whatever is waiting.
export function throttle<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait: number,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: Args | undefined;

  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    pending = undefined;
  };
  const open = () => {
    timer = setTimeout(() => {
      timer = undefined;
      if (!pending) return;
      const args = pending;
      pending = undefined;
      fn(...args);
      open();
    }, wait);
  };
  const throttled = (...args: Args) => {
    if (timer !== undefined) {
      pending = args;
      return;
    }
    fn(...args);
    open();
  };
  const flush = (...args: Args) => {
    cancel();
    fn(...args);
  };
  return Object.assign(throttled, { flush, cancel });
}
