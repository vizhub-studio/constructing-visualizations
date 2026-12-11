#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';

const file = 'riaa-us-revenue.csv';
const revision = '1f8dd3b92960f58726006532c11e9457864513ec';
const root = `https://raw.githubusercontent.com/d3/d3/${revision}`;
const path = `docs/public/data/${file}`;
const response = await fetch(`${root}/${path}`, {
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) throw new Error(`RIAA download: HTTP ${response.status}`);
const bytes = new Uint8Array(await response.arrayBuffer());
const csv = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
if (!/^format,group,year,revenue\r?\n[^\r\n]/.test(csv)) {
  throw new Error('Expected the four-column RIAA CSV');
}
await writeFile(new URL(file, import.meta.url), bytes);
console.log(`Wrote ${file} (${bytes.length} bytes)`);
