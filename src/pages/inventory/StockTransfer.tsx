import { useState } from 'react'
import { Plus, ArrowRight } from 'lucide-react'
import { PageHeader, StatusBadge, FormField, Select } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatDate } from '../../utils/format'
import type { StockTransfer as Transfer } from '../../types/inventory'

export default function StockTransfer() {
  const { transfers, products, addTransfer } = useErp()
  const [open, setOpen] = useState(false)
  const [productId, setProductId] = useState('')
  const [qty, setQty] = useState('1')
  const [from, setFrom] = useState('Durgapur')
  const [to, setTo] = useState('Kolkata')

  const product = products.find((p) => p.id === productId)

  const save = () => {
    if (!product || from === to) return
    addTransfer({
      date: new Date().toISOString().slice(0, 10),
      productName: product.name,
      sku: product.sku,
      qty: Number(qty) || 1,
      fromBranch: from,
      toBranch: to,
      status: 'In Transit',
      initiatedBy: 'Rajesh Verma',
    })
    setOpen(false); setProductId('')
  }

  const columns: Column<Transfer>[] = [
    { key: 'id', header: 'Transfer ID', render: (t) => <span className="font-semibold">{t.id}</span> },
    { key: 'date', header: 'Date', render: (t) => formatDate(t.date), sortValue: (t) => t.date },
    { key: 'product', header: 'Product', render: (t) => <div>{t.productName}<span className="block text-[11px] text-charcoal-muted">{t.sku}</span></div> },
    { key: 'qty', header: 'Qty', render: (t) => String(t.qty), align: 'center' },
    { key: 'route', header: 'Route', render: (t) => (
      <span className="inline-flex items-center gap-2 text-sm">{t.fromBranch} <ArrowRight size={13} className="text-gold-500" /> {t.toBranch}</span>
    ) },
    { key: 'by', header: 'Initiated By', render: (t) => t.initiatedBy },
    { key: 'status', header: 'Status', render: (t) => <StatusBadge label={t.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Stock Transfer"
        subtitle="Move inventory between Durgapur, Kolkata and Asansol branches"
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Transfer</button>}
      />
      <DataTable columns={columns} rows={transfers} rowKey={(t) => t.id} emptyTitle="No transfers yet" emptyMessage="Initiate a branch transfer to see it tracked here." />

      <Modal open={open} onClose={() => setOpen(false)} title="New Stock Transfer">
        <div className="space-y-4">
          <Select label="Product" value={productId} onChange={setProductId} options={[{ value: '', label: 'Select product…' }, ...products.map((p) => ({ value: p.id, label: `${p.name} (${p.sku})` }))]} />
          <FormField label="Quantity">
            <input type="number" className="neo-input" value={qty} onChange={(e) => setQty(e.target.value)} />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <Select label="From Branch" value={from} onChange={setFrom} options={['Durgapur', 'Kolkata', 'Asansol']} />
            <Select label="To Branch" value={to} onChange={setTo} options={['Durgapur', 'Kolkata', 'Asansol']} />
          </div>
          {from === to && <p className="text-xs text-red-500">Source and destination branches must be different.</p>}
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!product || from === to}>Initiate Transfer</button>
        </div>
      </Modal>
    </div>
  )
}
