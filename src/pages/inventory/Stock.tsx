import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Boxes, Coins, Gem, AlertTriangle, PackagePlus, PackageMinus } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge, KpiCard } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight, formatDate } from '../../utils/format'
import type { StockLedgerEntry } from '../../types/inventory'

export default function Stock() {
  const { products, stockLedger, currentBranch } = useErp()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('All Movements')

  const branchProducts = currentBranch === 'All Branches' ? products : products.filter((p) => p.branch === currentBranch)
  const stockValue = branchProducts.reduce((s, p) => s + p.sellingPrice * p.stockQuantity, 0)
  const goldGrams = branchProducts.filter((p) => p.metalType === 'Gold').reduce((s, p) => s + p.netWeight * p.stockQuantity, 0)
  const silverGrams = branchProducts.filter((p) => p.metalType === 'Silver').reduce((s, p) => s + p.netWeight * p.stockQuantity, 0)
  const diamondCt = branchProducts.reduce((s, p) => s + p.diamondWeight * p.stockQuantity, 0)
  const units = branchProducts.reduce((s, p) => s + p.stockQuantity, 0)
  const lowStock = branchProducts.filter((p) => p.status === 'Low Stock').length
  const outStock = branchProducts.filter((p) => p.status === 'Out of Stock').length

  const filtered = useMemo(() => {
    return stockLedger.filter((l) => {
      const q = search.toLowerCase()
      const matchQ = q === '' || l.productName.toLowerCase().includes(q) || l.sku.toLowerCase().includes(q) || l.reference.toLowerCase().includes(q)
      const matchT = type === 'All Movements' || l.type === type
      const matchB = currentBranch === 'All Branches' || l.branch === currentBranch
      return matchQ && matchT && matchB
    })
  }, [stockLedger, search, type, currentBranch])

  const columns: Column<StockLedgerEntry>[] = [
    { key: 'date', header: 'Date', render: (l) => formatDate(l.date), sortValue: (l) => l.date },
    { key: 'product', header: 'Product', render: (l) => <div><span className="font-semibold">{l.productName}</span><span className="block text-[11px] text-charcoal-muted">{l.sku}</span></div>, sortValue: (l) => l.productName },
    { key: 'opening', header: 'Opening', render: (l) => String(l.opening), align: 'center' },
    { key: 'in', header: 'Stock In', render: (l) => l.stockIn > 0 ? <span className="text-emerald-600 font-semibold">+{l.stockIn}</span> : '—', align: 'center' },
    { key: 'out', header: 'Stock Out', render: (l) => l.stockOut > 0 ? <span className="text-red-600 font-semibold">−{l.stockOut}</span> : '—', align: 'center' },
    { key: 'current', header: 'Current', render: (l) => <span className="font-bold">{l.current}</span>, align: 'center' },
    { key: 'gw', header: 'Gross Wt', render: (l) => formatWeight(l.grossWeight), align: 'right' },
    { key: 'nw', header: 'Net Wt', render: (l) => formatWeight(l.netWeight), align: 'right' },
    { key: 'value', header: 'Value', render: (l) => formatINR(l.value, { compact: true }), sortValue: (l) => l.value, align: 'right' },
    { key: 'ref', header: 'Reference', render: (l) => <span className="text-xs text-charcoal-muted">{l.reference}</span> },
    { key: 'user', header: 'User', render: (l) => l.user },
    { key: 'type', header: 'Type', render: (l) => <StatusBadge label={l.type} tone={l.type === 'Stock In' ? 'success' : l.type === 'Stock Out' ? 'danger' : 'info'} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Stock Overview"
        subtitle={`Opening Stock → Stock In → Stock Out → Current Stock · ${currentBranch}`}
        actions={
          <>
            <button className="neo-btn-ghost" onClick={() => navigate('/stock-in')}><PackagePlus size={15} /> Stock In</button>
            <button className="neo-btn-ghost" onClick={() => navigate('/stock-out')}><PackageMinus size={15} /> Stock Out</button>
          </>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-7 gap-4 mb-6">
        <KpiCard label="Stock Value" value={formatINR(stockValue, { compact: true })} icon={Boxes} accent="gold" />
        <KpiCard label="Gold" value={`${(goldGrams / 1000).toFixed(2)} kg`} icon={Coins} accent="gold" />
        <KpiCard label="Silver" value={`${(silverGrams / 1000).toFixed(2)} kg`} icon={Coins} accent="neutral" />
        <KpiCard label="Diamond" value={`${diamondCt.toFixed(1)} ct`} icon={Gem} accent="blue" />
        <KpiCard label="Total Units" value={String(units)} icon={Boxes} accent="green" />
        <KpiCard label="Low Stock" value={String(lowStock)} icon={AlertTriangle} accent="red" />
        <KpiCard label="Out of Stock" value={String(outStock)} icon={AlertTriangle} accent="red" />
      </div>

      <h3 className="font-semibold text-charcoal mb-3">Stock Ledger</h3>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search product, SKU, reference…" className="flex-1 max-w-md" />
        <Select value={type} onChange={setType} options={['All Movements', 'Stock In', 'Stock Out', 'Transfer', 'Adjustment']} className="w-44" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(l) => l.id} pageSize={10} emptyTitle="No ledger entries" emptyMessage="Stock movements will appear here as they happen." />
    </div>
  )
}
