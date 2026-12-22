import { useState } from 'react';
import { AdminHead, Tabs } from '@/components/AdminKit';
import { BarList, LineChart } from '@/components/Charts';
import { getCategory } from '@/data/catalog';
import { formatMoney, formatShortDate } from '@/data/format';
import { sampleCategorySales, sampleDays } from '@/data/sample';

type Metric = 'revenue' | 'orders';

export default function AnalyticsPage() {
  const [metric, setMetric] = useState<Metric>('revenue');
  const [table, setTable] = useState(false);
  const total = sampleDays.reduce((n, d) => n + d[metric], 0);
  const format = metric === 'revenue' ? formatMoney : (v: number) => `${v} orders`;
  const card = 'rounded-tile bg-white p-5 ring-1 ring-g200 md:p-6';

  return (
    <>
      <AdminHead title="Analytics" action={<Tabs label="Measure" value={metric} onChange={setMetric} options={[['revenue', 'Sales'], ['orders', 'Orders']]} />} />
      <section className={card}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[15px] font-normal tracking-normal text-g600">{metric === 'revenue' ? 'Sales' : 'Orders'}, last 30 days</h2>
            <p className="mt-1 text-[34px] leading-none font-semibold tracking-tight">{metric === 'revenue' ? formatMoney(total) : total}</p>
          </div>
          <button type="button" aria-expanded={table} onClick={() => setTable((t) => !t)} className="h-11 rounded-control px-3 text-[15px] font-medium hover:bg-g100">{table ? 'Show chart' : 'Show table'}</button>
        </div>
        {table ? (
          <div className="max-h-80 overflow-y-auto">
            <table className="w-full text-[15px]">
              <thead><tr className="text-left text-sm text-g500"><th scope="col" className="py-2 font-medium">Day</th><th scope="col" className="text-right font-medium">Orders</th><th scope="col" className="text-right font-medium">Sales</th></tr></thead>
              <tbody>
                {sampleDays.map((d) => (
                  <tr key={d.date} className="border-t border-g200"><td className="py-2">{formatShortDate(d.date)}</td><td className="text-right tabular-nums">{d.orders}</td><td className="text-right tabular-nums">{formatMoney(d.revenue)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <LineChart
            label={`${metric === 'revenue' ? 'Sales' : 'Orders'} per day over the last 30 days, sample data`}
            data={sampleDays.map((d) => ({ date: d.date, value: d[metric] }))}
            format={format}
            formatTick={(v) => (metric === 'revenue' ? `$${(v / 100).toLocaleString('en-US')}` : String(v))}
          />
        )}
      </section>
      <section className={`${card} mt-6`}>
        <h2 className="mb-4 text-lg">Sales by category</h2>
        <BarList data={sampleCategorySales.map((s) => ({ label: getCategory(s.categoryId)?.name ?? s.categoryId, value: s.revenue }))} format={formatMoney} />
      </section>
    </>
  );
}
