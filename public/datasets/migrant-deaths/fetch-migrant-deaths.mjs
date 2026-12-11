#!/usr/bin/env node

import { writeFile } from "node:fs/promises";

const GIST = "https://gist.github.com/curran/a9656d711a8ad31d812b8f9963ac441c";
const REVISION = "c22144062566de911ba32509613c84af2a99e8e2";
const FILE = "MissingMigrants-Global-2019-10-08T09-47-14-subset.csv";
const HEADER = [
  "Reported Date",
  "Total Dead and Missing",
  "Location Coordinates",
];

const response = await fetch(`${GIST}/raw/${REVISION}/${FILE}`, {
  signal: AbortSignal.timeout(30_000),
});
if (!response.ok) {
  throw new Error(`Missing Migrants download failed: HTTP ${response.status}`);
}

const bytes = new Uint8Array(await response.arrayBuffer());
const csv = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const firstNewline = csv.indexOf("\n");
const header = csv
  .slice(0, firstNewline)
  .trimEnd()
  .split(",")
  .map((column) => column.replace(/^"(.*)"$/, "$1"));

if (
  firstNewline < 0 ||
  header.length !== HEADER.length ||
  header.some((column, index) => column !== HEADER[index]) ||
  !csv.slice(firstNewline + 1).trim()
) {
  throw new Error("Expected the archived three-column Missing Migrants CSV");
}

await writeFile(new URL(FILE, import.meta.url), bytes);
console.log(`Wrote ${FILE} (${bytes.length} bytes)`);
