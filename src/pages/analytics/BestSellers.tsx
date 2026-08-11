import { Trophy } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'
import { PageHeader, ChartCard } from '../../components/ui'
import { bestSellers } from '../../data/analytics'
import { formatINR } from '../../utils/format'

const medal = ['🥇', '🥈', '🥉', '4', '5']

export default function BestSellers() {
  return (
    <div>
      <PageHeader title="Best Sellers" subtitle="Top performing products this quarter" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        {bestSellers.map((b, i) => (
          <div key={b.sku} className={`neo-card p-5 text-center ${i === 0 ? 'ring-2 ring-gold-300' : ''}`}>
            <div className="w-11 h-11 mx-auto rounded-full neo-inset flex items-center justify-center text-lg font-bold mb-3">
              {i < 3 ? medal[i] : <span className="text-charcoal-muted">#{i + 1}</span>}
            </div>
            <p className="font-semibold text-charcoal text-sm">{b.name}</p>
            <p className="text-[11px] text-charcoal-muted">{b.sku}</p>
            <p className="text-xl font-bold gold-text mt-2">{b.sold}</p>
            <p className="text-[11px] text-charcoal-muted">units sold</p>
            <div className="border-t border-ivory-200 mt-3 pt-3 grid grid-cols-2 gap-2 text-[11px]">
              <div><p className="text-charcoal-muted">Revenue</p><p className="font-bold text-charcoal">{formatINR(b.revenue, { compact: true })}</p></div>
              <div><p className="text-charcoal-muted">Profit</p><p className="font-bold text-emerald-700">{formatINR(b.profit, { compact: true })}</p></div>
            </div>
          </div>
        ))}
      </div>

      <ChartCard title="Revenue vs Profit — Top 5" subtitle="Quantity, revenue and profit comparison">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bestSellers}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} interval={0} />
              <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={54} />
              <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" name="Revenue" fill="#CDAC55" radius={[6, 6, 0, 0]} />
              <Bar dataKey="profit" name="Profit" fill="#6BA292" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <div className="neo-card p-5 mt-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center shadow-neo-sm shrink-0"><Trophy size={22} /></div>
        <div>
          <p className="font-semibold text-charcoal">Rope Gold Chain leads the quarter</p>
          <p className="text-sm text-charcoal-muted">48 units · {formatINR(5376000, { compact: true })} revenue · 15.8% margin. Consider a replenishment PO — current stock covers ~3 weeks of demand.</p>
        </div>
      </div>
    </div>
  )
}
