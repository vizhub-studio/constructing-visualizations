export interface Row {
  name: string;
  level: string;
  m49_code: string;
  iso_alpha3: string;
  parent_name: string;
  parent_m49: string;
  region_name: string;
  subregion_name: string;
}

export function parseRow(row: Record<string, string>): Row {
  if (
    !row.name?.trim() ||
    !row.m49_code?.trim() ||
    !/^\d+$/.test(row.level) ||
    (row.level !== '0' && !row.parent_m49?.trim())
  ) {
    throw new Error('Invalid geographic hierarchy row: ' + row.name);
  }
  return {
    name: row.name,
    level: row.level,
    m49_code: row.m49_code,
    iso_alpha3: row.iso_alpha3,
    parent_name: row.parent_name,
    parent_m49: row.parent_m49,
    region_name: row.region_name,
    subregion_name: row.subregion_name,
  };
}
