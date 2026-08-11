import { useNavigate } from 'react-router-dom'
import {
  IndianRupee, ShoppingBag, TrendingUp, ArrowDownToLine, ArrowUpFromLine, Boxes, Coins, CircleDollarSign,
  Gem, Users, FileText, AlertTriangle, Clock, ShoppingCart, UserPlus, PackagePlus, PackageMinus, CreditCard, Wrench, Plus,
} from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend, LineChart, Line,
} from 'recharts'
import { KpiCard, ChartCard, StatusBadge, Avatar } from '../components/ui'
import { MetalRatesWidget } from '../components/MetalRates'
import { useErp } from '../store/ErpContext'
import { formatINR, timeAgo } from '../utils/format'
import { salesTrend14d, categorySales, goldVsSilver, paymentDistribution, newVsReturning, stockMovement, topCustomers, bestSellers } from '../data/analytics'

const PIE_COLORS = ['#B8933D', '#7893B8', '#6BA292', '#C98A6B', '#9B7EB8', '#B8B478']

export default function Dashboard() {
  const navigate = useNavigate()
  const { products, customers, invoices, repairs, notifications } = useErp()

  const todaySales = invoices.filter((i) => i.date.startsWith('2026-08-11')).reduce((s, i) => s + i.total, 0) + 218000
  const monthSales = 4656000
  const receivables = customers.reduce((s, c) => s + c.outstanding, 0)
  const stockValue = products.reduce((s, p) => s + p.sellingPrice * p.stockQuantity, 0)
  const goldGrams = products.filter((p) => p.metalType === 'Gold').reduce((s, p) => s + p.netWeight * p.stockQuantity, 0)
  const silverGrams = products.filter((p) => p.metalType === 'Silver').reduce((s, p) => s + p.netWeight * p.stockQuantity, 0)
  const diamondCarats = products.reduce((s, p) => s + p.diamondWeight * p.stockQuantity, 0)
  const lowStock = products.filter((p) => p.status === 'Low Stock' || p.status === 'Out of Stock').length
  const pendingOrders = repairs.filter((r) => r.status !== 'Delivered').length

  const quickActions = [
    { label: 'Create Invoice', icon: ShoppingCart, path: '/pos' },
    { label: 'New Customer', icon: UserPlus, path: '/customers?new=1' },
    { label: 'Add Product', icon: Plus, path: '/products/new' },
    { label: 'Stock In', icon: PackagePlus, path: '/stock-in' },
    { label: 'Stock Out', icon: PackageMinus, path: '/stock-out' },
    { label: 'New Purchase', icon: ShoppingBag, path: '/purchases?new=1' },
    { label: 'Record Payment', icon: CreditCard, path: '/payments?new=1' },
    { label: 'Repair Entry', icon: Wrench, path: '/repairs?new=1' },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-charcoal">
          Good Morning, <span className="gold-text">Suprime</span>
        </h1>
        <p className="text-sm text-charcoal-muted mt-1">Here's what's happening across JSS Jewelers today, 11 August 2026.</p>
      </div>

      {/* KPI row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Sales — Today" value={formatINR(todaySales)} icon={IndianRupee} trend="+12.4% vs yesterday" trendUp accent="gold" />
        <KpiCard label="Total Sales — This Month" value={formatINR(monthSales, { compact: true })} icon={TrendingUp} trend="+8.2% vs July" trendUp accent="gold" />
        <KpiCard label="Total Purchase — This Month" value={formatINR(6841354, { compact: true })} icon={ShoppingBag} sub="5 supplier invoices" accent="blue" />
        <KpiCard label="Gross Profit — This Month" value={formatINR(745000, { compact: true })} icon={CircleDollarSign} trend="16.0% margin" trendUp accent="green" />
      </div>

      {/* KPI row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Outstanding Receivables" value={formatINR(receivables)} icon={ArrowDownToLine} sub={`${customers.filter((c) => c.outstanding > 0).length} customers with dues`} accent="red" />
        <KpiCard label="Outstanding Payables" value={formatINR(780000, { compact: true })} icon={ArrowUpFromLine} sub="4 suppliers pending" accent="red" />
        <KpiCard label="Total Stock Value" value={formatINR(stockValue, { compact: true })} icon={Boxes} sub={`${products.reduce((s, p) => s + p.stockQuantity, 0)} units in stock`} accent="gold" />
        <KpiCard label="Low Stock Items" value={String(lowStock)} icon={AlertTriangle} sub="Needs replenishment" accent="red" />
      </div>

      {/* KPI row 3 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard label="Gold Stock" value={`${(goldGrams / 1000).toFixed(2)} kg`} icon={Coins} sub={`${Math.round(goldGrams).toLocaleString('en-IN')} grams`} accent="gold" />
        <KpiCard label="Silver Stock" value={`${(silverGrams / 1000).toFixed(2)} kg`} icon={Coins} sub={`${Math.round(silverGrams).toLocaleString('en-IN')} grams`} accent="neutral" />
        <KpiCard label="Diamond Stock" value={`${diamondCarats.toFixed(1)} ct`} icon={Gem} sub="certified stones" accent="blue" />
        <KpiCard label="Customers" value={String(customers.length)} icon={Users} sub="registered" accent="green" />
        <KpiCard label="Orders — Month" value={String(invoices.length + 34)} icon={FileText} sub="invoices billed" accent="gold" />
        <KpiCard label="Pending Orders" value={String(pendingOrders)} icon={Clock} sub="repairs & customs" accent="blue" />
      </div>

      {/* Quick actions */}
      <div className="neo-card p-5">
        <h3 className="font-semibold text-charcoal text-[15px] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {quickActions.map((a) => (
            <button
              key={a.label}
              onClick={() => navigate(a.path)}
              className="neo-btn-ghost flex-col !gap-2 !py-4 hover:!text-gold-700 group"
            >
              <span className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <a.icon size={19} />
              </span>
              <span className="text-xs">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sales trend + Metal rates */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <ChartCard title="Sales & Profit Trend" subtitle="Last 14 days across all branches" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesTrend14d} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B8933D" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#B8933D" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6BA292" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6BA292" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={52} />
                <Tooltip formatter={(v: number, name: string) => [formatINR(v), name === 'sales' ? 'Sales' : 'Profit']} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Area type="monotone" dataKey="sales" stroke="#B8933D" strokeWidth={2.5} fill="url(#salesGrad)" name="sales" />
                <Area type="monotone" dataKey="profit" stroke="#6BA292" strokeWidth={2} fill="url(#profitGrad)" name="profit" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <MetalRatesWidget />
      </div>

      {/* Best sellers + category + payment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Best-Selling Products" subtitle="This quarter, by units">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bestSellers} layout="vertical" margin={{ left: 0, right: 12 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11, fill: '#4A453E' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => [`${v} sold`, 'Units']} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="sold" radius={[0, 8, 8, 0]} fill="#CDAC55" barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Best-Selling Categories" subtitle="August sales share">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categorySales} dataKey="sales" nameKey="category" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {categorySales.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Payment Methods" subtitle="Share of collections">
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
      </div>

      {/* Gold vs Silver + customers + stock movement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Gold vs Silver vs Diamond" subtitle="Monthly sales by metal">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goldVsSilver}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={46} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="gold" name="Gold" stackId="a" fill="#CDAC55" radius={[0, 0, 0, 0]} />
                <Bar dataKey="diamond" name="Diamond" stackId="a" fill="#7893B8" />
                <Bar dataKey="silver" name="Silver" stackId="a" fill="#B9BEC7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="New vs Returning Customers" subtitle="Monthly count">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={newVsReturning}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="newCustomers" name="New" stroke="#6BA292" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="returning" name="Returning" stroke="#B8933D" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <ChartCard title="Stock Movement" subtitle="Units in vs out, weekly">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockMovement}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="stockIn" name="Stock In" fill="#6BA292" radius={[6, 6, 0, 0]} barSize={14} />
                <Bar dataKey="stockOut" name="Stock Out" fill="#C98A6B" radius={[6, 6, 0, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Top customers + recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="Top Customers by Purchase Value" subtitle="Lifetime value" actions={<button className="text-xs font-semibold text-gold-600 hover:text-gold-700" onClick={() => navigate('/customers')}>View all →</button>}>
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
        <ChartCard title="Recent Activity" subtitle="Latest alerts and events" actions={<StatusBadge label={`${notifications.filter((n) => !n.read).length} new`} tone="gold" />}>
          <div className="space-y-3">
            {notifications.slice(0, 5).map((n) => (
              <div key={n.id} className="flex items-start gap-3 neo-inset rounded-xl px-4 py-3">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.severity === 'critical' ? 'bg-red-500' : n.severity === 'warning' ? 'bg-amber-500' : n.severity === 'success' ? 'bg-emerald-500' : 'bg-sky-500'}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-charcoal">{n.title}</p>
                  <p className="text-xs text-charcoal-muted truncate">{n.message}</p>
                </div>
                <span className="text-[11px] text-charcoal-muted shrink-0">{timeAgo(n.time)}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
