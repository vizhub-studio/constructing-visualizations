import { readFile, writeFile } from 'node:fs/promises';
import { csvParse } from 'd3-dsv';
const url = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_admin_0_countries.geojson';
const response = await fetch(url);
if (!response.ok) throw new Error('Natural Earth download failed: ' + response.status);
const source = await response.json();
const hierarchy = csvParse(await readFile(new URL('../un-m49/un_m49_hierarchy.csv', import.meta.url), 'utf8'));
const codes = new Set(hierarchy.filter(row => row.iso_alpha3).map(row => row.m49_code));
// Natural Earth ISO_N3_EH identifies Norway and France when ISO_N3 is -99.
// Use the two reviewed numeric overrides, not a fallback to names.
const overrides = new Map([[1159321109, '578'], [1159320637, '250']]);
const geometry = { type: 'FeatureCollection', features: source.features.map(f => ({ type: 'Feature', id: String(f.properties.NE_ID), properties: { name: f.properties.NAME, m49: /^\d{3}$/.test(f.properties.ISO_N3) ? f.properties.ISO_N3 : (overrides.get(f.properties.NE_ID) ?? null) }, geometry: f.geometry })) };
const exceptions = geometry.features.filter(f => !codes.has(f.properties.m49)).map(f => ({ id: f.id, name: f.properties.name, m49: f.properties.m49 }));
await writeFile(new URL('./countries-110m.geojson', import.meta.url), JSON.stringify(geometry) + '\n');
await writeFile(new URL('./unmatched.json', import.meta.url), JSON.stringify(exceptions, null, 2) + '\n');
