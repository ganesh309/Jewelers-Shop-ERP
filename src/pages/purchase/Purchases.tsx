import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader, SearchInput, StatusBadge, FormField, Select } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, formatWeight, genId } from '../../utils/format'
import type { Purchase } from '../../types/purchase'

export default function Purchases() {
  const { purchases, suppliers, addPurchase } = useErp()
  const [params] = useSearchParams()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const [invoiceNumber, setInvoiceNumber] = useState('')
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id ?? '')
  const [productDesc, setProductDesc] = useState('')
  const [qty, setQty] = useState('1')
  const [weight, setWeight] = useState('0')
  const [purity, setPurity] = useState('22K')
  const [rate, setRate] = useState('6280')
  const [making, setMaking] = useState('0')
  const [discount, setDiscount] = useState('0')

  useEffect(() => { if (params.get('new')) setOpen(true) }, [params])

  const filtered = purchases.filter((p) => {
    const q = search.toLowerCase()
    return q === '' || p.invoiceNumber.toLowerCase().includes(q) || p.supplierName.toLowerCase().includes(q)
  })

  const itemTotal = Math.round((Number(weight) || 0) * (Number(rate) || 0) + (Number(making) || 0))
  const subtotal = itemTotal
  const disc = Number(discount) || 0
  const gst = Math.round((subtotal - disc) * 0.03)
  const total = subtotal - disc + gst

  const save = () => {
    const supplier = suppliers.find((s) => s.id === supplierId)
    if (!supplier || !invoiceNumber.trim() || !productDesc.trim()) return
    const p: Purchase = {
      id: genId('PUR'),
      invoiceNumber: invoiceNumber.trim(),
      date: new Date().toISOString().slice(0, 10),
      supplierId: supplier.id,
      supplierName: supplier.name,
      items: [{ product: productDesc, qty: Number(qty) || 1, weight: Number(weight) || 0, purity, rate: Number(rate) || 0, makingCharge: Number(making) || 0, total: itemTotal }],
      subtotal,
      discount: disc,
      gst,
      total,
      paid: 0,
      outstanding: total,
      status: 'Unpaid',
      branch: 'Durgapur',
    }
    addPurchase(p)
    setOpen(false)
    setInvoiceNumber(''); setProductDesc('')
  }

  const columns: Column<Purchase>[] = [
    { key: 'inv', header: 'Invoice', render: (p) => <span className="font-semibold">{p.invoiceNumber}</span> },
    { key: 'date', header: 'Date', render: (p) => formatDate(p.date), sortValue: (p) => p.date },
    { key: 'supplier', header: 'Supplier', render: (p) => <span className="font-medium">{p.supplierName}</span>, sortValue: (p) => p.supplierName },
    { key: 'items', header: 'Items', render: (p) => (
      <div className="text-xs">{p.items.map((i) => i.product).join(', ')}<span className="block text-charcoal-muted">{p.items.reduce((s, i) => s + i.qty, 0)} pcs · {formatWeight(p.items.reduce((s, i) => s + i.weight, 0))}</span></div>
    ) },
    { key: 'gst', header: 'GST', render: (p) => formatINR(p.gst), align: 'right' },
    { key: 'total', header: 'Total', render: (p) => <span className="font-semibold">{formatINR(p.total)}</span>, sortValue: (p) => p.total, align: 'right' },
    { key: 'outstanding', header: 'Outstanding', render: (p) => p.outstanding > 0 ? <span className="text-red-600 font-semibold">{formatINR(p.outstanding)}</span> : <span className="text-charcoal-muted">—</span>, sortValue: (p) => p.outstanding, align: 'right' },
    { key: 'status', header: 'Status', render: (p) => <StatusBadge label={p.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Purchases"
        subtitle={`${purchases.length} purchase invoices · ${formatINR(purchases.reduce((s, p) => s + p.total, 0), { compact: true })} this period`}
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Purchase</button>}
      />
      <SearchInput value={search} onChange={setSearch} placeholder="Search invoice or supplier…" className="max-w-md mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(p) => p.id} emptyTitle="No purchases" emptyMessage="Record a purchase entry from a supplier invoice." />

      <Modal open={open} onClose={() => setOpen(false)} title="New Purchase Entry" wide>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Purchase Invoice No." required><input className="neo-input" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} placeholder="e.g. KGH/2026/4490" /></FormField>
          <Select label="Supplier" value={supplierId} onChange={setSupplierId} options={suppliers.map((s) => ({ value: s.id, label: s.name }))} />
          <FormField label="Product / Description" required className="md:col-span-2"><input className="neo-input" value={productDesc} onChange={(e) => setProductDesc(e.target.value)} placeholder="e.g. 22K Gold Chains (bulk)" /></FormField>
          <FormField label="Quantity"><input type="number" className="neo-input" value={qty} onChange={(e) => setQty(e.target.value)} /></FormField>
          <FormField label="Total Weight (g)"><input type="number" className="neo-input" value={weight} onChange={(e) => setWeight(e.target.value)} /></FormField>
          <Select label="Purity" value={purity} onChange={setPurity} options={['24K', '22K', '18K', '925 Silver', 'VS1 Diamond']} />
          <FormField label="Rate (₹/g)"><input type="number" className="neo-input" value={rate} onChange={(e) => setRate(e.target.value)} /></FormField>
          <FormField label="Making Charges (₹)"><input type="number" className="neo-input" value={making} onChange={(e) => setMaking(e.target.value)} /></FormField>
          <FormField label="Discount (₹)"><input type="number" className="neo-input" value={discount} onChange={(e) => setDiscount(e.target.value)} /></FormField>
        </div>
        <div className="neo-inset rounded-xl p-4 mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div><p className="section-label">Subtotal</p><p className="font-semibold mt-0.5">{formatINR(subtotal)}</p></div>
          <div><p className="section-label">Discount</p><p className="font-semibold mt-0.5">− {formatINR(disc)}</p></div>
          <div><p className="section-label">GST (3%)</p><p className="font-semibold mt-0.5">{formatINR(gst)}</p></div>
          <div><p className="section-label">Total</p><p className="font-bold gold-text mt-0.5">{formatINR(total)}</p></div>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!invoiceNumber.trim() || !productDesc.trim()}>Record Purchase</button>
        </div>
      </Modal>
    </div>
  )
}
