import { useState } from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts'
import { PageHeader, ChartCard, Select, Stat, StatusBadge } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'

export default function ProductPerformance() {
  const { products } = useErp()
  const [productId, setProductId] = useState('PRD-1008')
  const product = products.find((p) => p.id === productId) ?? products[0]

  const monthly = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((m, i) => {
    const factor = [0.12, 0.18, 0.15, 0.2, 0.22, 0.13][i]
    return {
      month: m,
      sold: Math.max(0, Math.round(product.soldCount * factor)),
      revenue: Math.round(product.revenue * factor),
      profit: Math.round(product.profit * factor),
      stockIn: Math.round(product.soldCount * factor * 1.1),
      stockOut: Math.round(product.soldCount * factor),
    }
  })

  const avgPrice = product.soldCount > 0 ? Math.round(product.revenue / product.soldCount) : product.sellingPrice

  return (
    <div>
      <PageHeader
        title="Product Performance"
        subtitle="Item-level sales, stock and profitability"
        actions={<Select value={product.id} onChange={setProductId} options={products.map((p) => ({ value: p.id, label: `${p.name} (${p.sku})` }))} className="w-72" />}
      />

      <div className="neo-card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <img src={product.image} alt={product.name} className="w-24 h-24 rounded-2xl" />
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="font-display text-2xl font-semibold text-charcoal">{product.name} <span className="text-charcoal-muted text-lg">{product.sku}</span></h2>
              <StatusBadge label={product.status} />
            </div>
            <p className="text-sm text-charcoal-muted mt-1">{product.category} · {product.purity} · {product.collection} Collection</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-6">
          <Stat label="Total Sold" value={product.soldCount} />
          <Stat label="Revenue" value={formatINR(product.revenue, { compact: true })} />
          <Stat label="Profit" value={formatINR(product.profit, { compact: true })} />
          <Stat label="Current Stock" value={product.stockQuantity} />
          <Stat label="Avg. Selling Price" value={formatINR(avgPrice)} />
          <Stat label="Last Sold" value={product.lastSold === '—' ? '—' : formatDate(product.lastSold)} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <ChartCard title="Sales Trend" subtitle="Units sold per month">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly}>
                <defs>
                  <linearGradient id="ppGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B8933D" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#B8933D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Area type="monotone" dataKey="sold" name="Units" stroke="#B8933D" strokeWidth={2.5} fill="url(#ppGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Stock Movement" subtitle="In vs out per month">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="stockIn" name="Stock In" fill="#6BA292" radius={[5, 5, 0, 0]} barSize={12} />
                <Bar dataKey="stockOut" name="Stock Out" fill="#C98A6B" radius={[5, 5, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Revenue" subtitle="Monthly revenue contribution">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#CDAC55" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Profit" subtitle="Monthly profit contribution">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => formatINR(v, { compact: true })} tick={{ fontSize: 10, fill: '#8A8377' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Bar dataKey="profit" name="Profit" fill="#6BA292" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
