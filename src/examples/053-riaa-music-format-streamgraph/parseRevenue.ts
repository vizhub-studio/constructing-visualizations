export interface RevenueRow {
  format: string;
  group: string;
  year: string;
  revenue: string;
}

export function parseRevenue(raw: RevenueRow) {
  const { format, group, year, revenue } = raw;
  if (!format.trim() || !group.trim() || !/^\d{4}-01-01$/.test(year)) {
    throw new Error('Invalid music format or year');
  }
  const value = Number(revenue);
  if (!revenue.trim() || !Number.isFinite(value) || value < 0) {
    throw new Error('Invalid reported revenue');
  }
  return { raw, format, group, year: Number(year.slice(0, 4)), revenue: value };
}

export type Revenue = ReturnType<typeof parseRevenue>;
