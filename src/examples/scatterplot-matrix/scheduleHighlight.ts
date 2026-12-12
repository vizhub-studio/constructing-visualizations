export function scheduleHighlight(update: () => void) {
  let frame: number | null = null;

  function cancel() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  function flush() {
    cancel();
    update();
  }

  function queue() {
    if (frame !== null) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      update();
    });
  }

  return { queue, flush, cancel };
}
