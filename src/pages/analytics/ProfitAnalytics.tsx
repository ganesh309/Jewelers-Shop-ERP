import { ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts'
import { TrendingUp, Percent, IndianRupee, PiggyBank } from 'lucide-react'
import { PageHeader, ChartCard, KpiCard } from '../../components/ui'
import { monthlySales, profitByCategory, bestSellers } from '../../data/analytics'
import { formatINR } from '../../utils/format'

export default function ProfitAnalytics() {
  const augProfit = 745000
  return (
    <div>
      <PageHeader title="Profit Analytics" subtitle="Margins, profitability by category and product" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Gross Profit — Aug" value={formatINR(augProfit, { compact: true })} icon={IndianRupee} trend="+6.1% vs Jul" trendUp accent="green" />
        <KpiCard label="Gross Margin" value="16.0%" icon={Percent} sub="blended across categories" accent="gold" />
        <KpiCard label="Best Margin Category" value="Silver 18.1%" icon={TrendingUp} accent="blue" />
        <KpiCard label="Net Profit (est.)" value={formatINR(482000, { compact: true })} icon={PiggyBank} sub="after operating expenses" accent="green" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <ChartCard title="Sales vs Profit" subtitle="Trailing 12 months" className="xl:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlySales}>
                <defs>
                  <linearGradient id="pfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CDAC55" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#CDAC55" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={54} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="sales" name="Sales" stroke="#CDAC55" strokeWidth={2} fill="url(#pfGrad)" />
                <Line type="monotone" dataKey="profit" name="Profit" stroke="#6BA292" strokeWidth={2.5} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Profit by Category" subtitle="August — revenue, cost and profit">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={profitByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="category" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={52} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#CDAC55" radius={[5, 5, 0, 0]} />
                <Bar dataKey="cost" name="Cost" fill="#E8E2D6" radius={[5, 5, 0, 0]} />
                <Bar dataKey="profit" name="Profit" fill="#6BA292" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Most Profitable Products" subtitle="Quarter to date">
          <div className="space-y-3 pt-1">
            {[...bestSellers].sort((a, b) => b.profit - a.profit).map((b) => {
              const margin = Math.round((b.profit / b.revenue) * 1000) / 10
              return (
                <div key={b.sku} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-charcoal truncate">{b.name}</p>
                    <p className="text-[11px] text-charcoal-muted">{b.sku} · {b.sold} sold · {margin}% margin</p>
                  </div>
                  <p className="text-sm font-bold text-emerald-700 shrink-0">{formatINR(b.profit, { compact: true })}</p>
                </div>
              )
            })}
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
