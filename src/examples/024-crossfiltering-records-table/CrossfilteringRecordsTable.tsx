import { useMemo, useState } from 'react';
import { Histogram, type Interval } from './Histogram';
import { attributes, matches, type Filters, type Key } from './config';
import { usePenguinsDataset } from './usePenguinsDataset';

export function CrossfilteringRecordsTable() {
 const data = usePenguinsDataset();
 const [filters, setFilters] = useState<Filters>({});
 const filteredData = useMemo(() => data?.filter(row => matches(row, filters)) ?? null, [data, filters]);
 function change(key: Key, range: Interval | null) {
   setFilters(previous => {
     const next = { ...previous };
     if (range) next[key] = range; else delete next[key];
     return next;
   });
 }
 if (!data || !filteredData) return <p>Loading penguins…</p>;
 return <main className="w-full h-full flex flex-col p-3 gap-2 overflow-auto">
  <header className="flex justify-between items-center"><h1 className="font-semibold">Crossfiltering with a Records Table</h1><button onClick={() => setFilters({})}>Clear filters</button></header>
  <p>{filteredData.length} of {data.length} matching records</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 flex-1 min-h-[440px] gap-2">
    {attributes.map(attribute => <section key={attribute.key} className="flex flex-col min-h-[200px]"><button className="text-sm self-end" onClick={() => change(attribute.key, null)}>Clear {attribute.label}</button>
     <Histogram data={data} filteredData={filteredData} value={attribute.value} label={attribute.label} interval={filters[attribute.key] ?? null} onInterval={range => change(attribute.key, range)}/>
    </section>)}
  </div>
  <section className="overflow-auto"><p>Showing {Math.min(20, filteredData.length)} of {filteredData.length} matching records</p><table className="w-full text-sm"><thead><tr>{['species','island','bill_length_mm','bill_depth_mm','flipper_length_mm','body_mass_g','sex','year'].map(key=><th key={key} className="text-left p-1">{key}</th>)}</tr></thead><tbody>{filteredData.slice(0,20).map((row,index)=><tr key={index} className="border-t">{Object.values(row).map((value,i)=><td key={i} className="p-1">{String(value)}</td>)}</tr>)}</tbody></table></section>
 </main>;
}
