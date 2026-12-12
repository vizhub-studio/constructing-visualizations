export function clockLabel(minute: { valueOf(): number }) {
  const hours = Math.floor(Number(minute) / 60);
  const minutes = String(Number(minute) % 60).padStart(2, '0');
  return hours + ':' + minutes;
}
