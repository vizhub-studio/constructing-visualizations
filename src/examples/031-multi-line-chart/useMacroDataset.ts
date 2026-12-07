import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
export interface MacroRow {
  date: string;
  sp500: number;
  fed_funds_rate: number;
  cpi: number;
  unemployment_rate: number;
  real_gdp: number;
  treasury_10y: number;
  breakeven_inflation: number;
}

export function parseMacroRow(row: Record<string, string>): MacroRow {
  return {
    date: row.date,
    sp500: row.sp500?.trim() ? Number(row.sp500) : NaN,
    fed_funds_rate: row.fed_funds_rate?.trim()
      ? Number(row.fed_funds_rate)
      : NaN,
    cpi: row.cpi?.trim() ? Number(row.cpi) : NaN,
    unemployment_rate: row.unemployment_rate?.trim()
      ? Number(row.unemployment_rate)
      : NaN,
    real_gdp: row.real_gdp?.trim() ? Number(row.real_gdp) : NaN,
    treasury_10y: row.treasury_10y?.trim() ? Number(row.treasury_10y) : NaN,
    breakeven_inflation: row.breakeven_inflation?.trim()
      ? Number(row.breakeven_inflation)
      : NaN,
  };
}

export function useMacroDataset() {
  const [data, setData] = useState<MacroRow[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    csv(
      import.meta.env.BASE_URL + 'datasets/fred-macro/fred_macro.csv',
      init,
      parseMacroRow,
    )
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}
