export function measure(source) {
  const rows = source.replace(/\r\n?/g,'\n').split('\n');
  if (rows.at(-1) === '') rows.pop();
  const width = row => {
    let columns = 0;
    for (const char of row) {
      if (char === '\t') columns += 4 - columns % 4;
      else if (/\p{Mark}/u.test(char)) continue;
      else if (/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\p{Emoji_Presentation}\uFF01-\uFF60]/u.test(char)) columns += 2;
      else columns++;
    }
    return columns;
  };
  return [rows.length, Math.max(0,...rows.map(width))];
}
