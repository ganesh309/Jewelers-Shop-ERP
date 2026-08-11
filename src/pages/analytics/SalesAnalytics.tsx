import { useState } from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts'
import { PageHeader, ChartCard, Tabs } from '../../components/ui'
import { formatINR } from '../../utils/format'
import { salesTrend14d, monthlySales, categorySales, employeeSales, paymentDistribution, topCustomers, hourlyFootfall } from '../../data/analytics'

const PIE_COLORS = ['#B8933D', '#7893B8', '#6BA292', '#C98A6B', '#9B7EB8', '#B8B478']
const ranges = ['Today', '7 Days', '30 Days', '3 Months', '1 Year']

export default function SalesAnalytics() {
  const [range, setRange] = useState('30 Days')
  const trendData = range === 'Today' ? salesTrend14d.slice(-1) : range === '7 Days' ? salesTrend14d.slice(-7) : salesTrend14d

  return (
    <div>
      <PageHeader title="Sales Analytics" subtitle="Sales performance across time, products, employees and payment modes" actions={<Tabs tabs={ranges} active={range} onChange={setRange} />} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <ChartCard title="Daily Sales" subtitle={range === 'Today' ? 'Today' : `Last ${range.toLowerCase()}`}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="saGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B8933D" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#B8933D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={52} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Area type="monotone" dataKey="sales" name="Sales" stroke="#B8933D" strokeWidth={2.5} fill="url(#saGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Monthly & Yearly Sales" subtitle="Trailing 12 months">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={52} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="sales" name="Sales" fill="#CDAC55" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Category-wise Sales" subtitle="August">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categorySales} dataKey="sales" nameKey="category" innerRadius={50} outerRadius={85} paddingAngle={3}>
                  {categorySales.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Employee-wise Sales" subtitle="August vs target">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeSales} layout="vertical" margin={{ right: 12 }}>
                <XAxis type="number" tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={95} tick={{ fontSize: 11, fill: '#4A453E' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="sales" name="Sales" fill="#CDAC55" radius={[0, 6, 6, 0]} barSize={14} />
                <Bar dataKey="target" name="Target" fill="#E8E2D6" radius={[0, 6, 6, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Customer-wise Sales" subtitle="Top customers by lifetime value">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCustomers} layout="vertical" margin={{ right: 12 }}>
                <XAxis type="number" tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: '#4A453E' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="value" name="Purchases" fill="#7893B8" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Payment-wise Sales" subtitle="Share of collections">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={paymentDistribution} dataKey="value" nameKey="method" outerRadius={85}>
                  {paymentDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Walk-ins vs Billed" subtitle="Hourly conversion, today" className="xl:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyFootfall}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="walkins" name="Walk-ins" fill="#E8E2D6" radius={[6, 6, 0, 0]} barSize={16} />
                <Bar dataKey="billed" name="Billed" fill="#CDAC55" radius={[6, 6, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
