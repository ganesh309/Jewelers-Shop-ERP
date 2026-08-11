import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'
import { Users, UserPlus, Repeat2, Crown } from 'lucide-react'
import { PageHeader, ChartCard, KpiCard, Avatar } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { newVsReturning, topCustomers } from '../../data/analytics'
import { formatINR } from '../../utils/format'

const PIE_COLORS = ['#B8933D', '#7893B8', '#6BA292']

export default function CustomerAnalytics() {
  const { customers } = useErp()
  const segments = [
    { name: 'High Value', value: customers.filter((c) => c.segment === 'High Value').length },
    { name: 'Returning', value: customers.filter((c) => c.segment === 'Returning').length },
    { name: 'New', value: customers.filter((c) => c.segment === 'New').length },
  ]
  const tiers = [
    { name: 'Platinum', value: customers.filter((c) => c.loyaltyTier === 'Platinum').length },
    { name: 'Gold', value: customers.filter((c) => c.loyaltyTier === 'Gold').length },
    { name: 'Silver', value: customers.filter((c) => c.loyaltyTier === 'Silver').length },
  ]
  const avgOrderValue = Math.round(customers.reduce((s, c) => s + c.totalSpending, 0) / Math.max(1, customers.reduce((s, c) => s + c.orders, 0)))

  return (
    <div>
      <PageHeader title="Customer Analytics" subtitle="Segments, retention and lifetime value" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total Customers" value={String(customers.length)} icon={Users} accent="gold" />
        <KpiCard label="New This Month" value={String(customers.filter((c) => c.joinedDate.startsWith('2026-08')).length)} icon={UserPlus} accent="green" />
        <KpiCard label="Repeat Rate" value="72%" icon={Repeat2} sub="orders from returning customers" accent="blue" />
        <KpiCard label="Avg. Order Value" value={formatINR(avgOrderValue)} icon={Crown} accent="gold" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <ChartCard title="New vs Returning" subtitle="Monthly customer mix">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={newVsReturning}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="newCustomers" name="New" stroke="#6BA292" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="returning" name="Returning" stroke="#B8933D" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Top Customers" subtitle="By lifetime purchase value">
          <div className="space-y-3">
            {topCustomers.map((c, i) => (
              <div key={c.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-charcoal-muted w-4">{i + 1}</span>
                <Avatar name={c.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-charcoal truncate">{c.name}</p>
                  <p className="text-[11px] text-charcoal-muted">{c.orders} orders</p>
                </div>
                <p className="text-sm font-bold gold-text">{formatINR(c.value, { compact: true })}</p>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Customer Segments" subtitle="Live from CRM">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={segments} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>
                  {segments.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Loyalty Tiers" subtitle="Members per tier">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tiers}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="value" name="Members" fill="#CDAC55" radius={[6, 6, 0, 0]} barSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
