import { Landmark, Wallet, TrendingUp, TrendingDown } from 'lucide-react'
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { PageHeader, ChartCard, KpiCard, StatusBadge } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { monthlySales } from '../../data/analytics'
import { formatINR, formatDateTime } from '../../utils/format'

const accounts = [
  { name: 'HDFC Current A/C — 4521', type: 'Bank', balance: 2845000 },
  { name: 'SBI Current A/C — 9012', type: 'Bank', balance: 1268000 },
  { name: 'Cash — Durgapur', type: 'Cash', balance: 385000 },
  { name: 'Cash — Kolkata', type: 'Cash', balance: 292000 },
  { name: 'Cash — Asansol', type: 'Cash', balance: 148000 },
]

export default function Accounts() {
  const { payments, expenses } = useErp()
  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0)
  const inflow = payments.reduce((s, p) => s + p.amount, 0)
  const outflow = expenses.reduce((s, e) => s + e.amount, 0)

  const cashflow = monthlySales.slice(-6).map((m) => ({
    month: m.month,
    inflow: Math.round(m.sales * 0.92),
    outflow: Math.round(m.purchases * 0.85 + 820000),
    net: Math.round(m.sales * 0.92 - (m.purchases * 0.85 + 820000)),
  }))

  const ledger = [
    ...payments.slice(0, 5).map((p) => ({ id: p.id, date: p.date, desc: `Payment from ${p.customerName} (${p.invoiceNumber})`, amount: p.amount, type: 'in' as const })),
    ...expenses.slice(0, 4).map((e) => ({ id: e.id, date: e.date, desc: e.description, amount: e.amount, type: 'out' as const })),
  ].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      <PageHeader title="Accounts" subtitle="Bank and cash positions with cash flow" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Total Balance" value={formatINR(totalBalance, { compact: true })} icon={Landmark} accent="gold" />
        <KpiCard label="Inflows — Aug" value={formatINR(inflow, { compact: true })} icon={TrendingUp} accent="green" />
        <KpiCard label="Outflows — Aug" value={formatINR(outflow, { compact: true })} icon={TrendingDown} accent="red" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="neo-card p-6">
          <h3 className="font-semibold text-charcoal mb-4 inline-flex items-center gap-2"><Wallet size={16} className="text-gold-600" /> Accounts</h3>
          <div className="space-y-3">
            {accounts.map((a) => (
              <div key={a.name} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{a.name}</p>
                  <StatusBadge label={a.type} tone={a.type === 'Bank' ? 'info' : 'gold'} />
                </div>
                <p className="text-sm font-bold text-charcoal">{formatINR(a.balance, { compact: true })}</p>
              </div>
            ))}
          </div>
        </div>

        <ChartCard title="Cash Flow" subtitle="Last 6 months" className="xl:col-span-2">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={cashflow}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={56} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="inflow" name="Inflow" fill="#6BA292" radius={[5, 5, 0, 0]} barSize={18} />
                <Bar dataKey="outflow" name="Outflow" fill="#C98A6B" radius={[5, 5, 0, 0]} barSize={18} />
                <Line type="monotone" dataKey="net" name="Net" stroke="#B8933D" strokeWidth={2.5} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <div className="neo-card p-6 mt-5">
        <h3 className="font-semibold text-charcoal mb-4">Recent Transactions</h3>
        <div className="space-y-2.5">
          {ledger.map((t) => (
            <div key={t.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-charcoal truncate">{t.desc}</p>
                <p className="text-[11px] text-charcoal-muted">{formatDateTime(t.date)}</p>
              </div>
              <p className={`text-sm font-bold shrink-0 ${t.type === 'in' ? 'text-emerald-700' : 'text-red-600'}`}>
                {t.type === 'in' ? '+' : '−'}{formatINR(t.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
