export function measure(source) {
  const rows = source.replace(/\r\n?/g,'\n').split('\n');
  if (rows.at(-1) === '') rows.pop();
  const width = row => [...row].reduce((n,c) => c === '\t' ? n + 4 - n % 4 : /\p{Mark}/u.test(c) ? n : n + 1, 0);
  return [rows.length, Math.max(0,...rows.map(width))];
}
