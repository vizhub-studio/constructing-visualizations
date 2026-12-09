export function nextIndex(
  current: number | null,
  key: string,
  count: number,
): number | null {
  if (!count || key === 'Escape') return null;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  const direction =
    key === 'ArrowLeft' || key === 'ArrowUp'
      ? -1
      : key === 'ArrowRight' || key === 'ArrowDown'
        ? 1
        : 0;
  if (!direction) return current;
  if (current === null) return direction > 0 ? 0 : count - 1;
  return Math.min(count - 1, Math.max(0, current + direction));
}

export const navigationKeys = [
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'Escape',
];
