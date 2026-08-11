import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader, SearchInput, StatusBadge, FormField, Select } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { PurchaseReturn } from '../../types/purchase'

export default function PurchaseReturns() {
  const { purchaseReturns, purchases, addPurchaseReturn } = useErp()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [purchaseId, setPurchaseId] = useState('')
  const [returnType, setReturnType] = useState<'Full' | 'Partial'>('Partial')
  const [reason, setReason] = useState('')
  const [amount, setAmount] = useState('')

  const filtered = purchaseReturns.filter((r) => {
    const q = search.toLowerCase()
    return q === '' || r.purchaseInvoice.toLowerCase().includes(q) || r.supplierName.toLowerCase().includes(q) || r.product.toLowerCase().includes(q)
  })

  const selectedPurchase = purchases.find((p) => p.id === purchaseId)

  const save = () => {
    if (!selectedPurchase || !reason.trim()) return
    const amt = returnType === 'Full' ? selectedPurchase.total : Number(amount) || 0
    addPurchaseReturn({
      id: genId('PRET'),
      date: new Date().toISOString().slice(0, 10),
      purchaseInvoice: selectedPurchase.invoiceNumber,
      supplierName: selectedPurchase.supplierName,
      product: selectedPurchase.items[0]?.product ?? '',
      qty: returnType === 'Full' ? selectedPurchase.items.reduce((s, i) => s + i.qty, 0) : 1,
      reason,
      amount: amt,
      type: returnType,
      status: 'Pending',
    })
    setOpen(false); setPurchaseId(''); setReason(''); setAmount('')
  }

  const columns: Column<PurchaseReturn>[] = [
    { key: 'id', header: 'Return ID', render: (r) => <span className="font-semibold">{r.id}</span> },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date), sortValue: (r) => r.date },
    { key: 'inv', header: 'Purchase Invoice', render: (r) => r.purchaseInvoice },
    { key: 'supplier', header: 'Supplier', render: (r) => <span className="font-medium">{r.supplierName}</span>, sortValue: (r) => r.supplierName },
    { key: 'product', header: 'Product', render: (r) => <span className="text-xs">{r.product}</span> },
    { key: 'qty', header: 'Qty', render: (r) => String(r.qty), align: 'center' },
    { key: 'type', header: 'Type', render: (r) => <StatusBadge label={r.type} tone={r.type === 'Full' ? 'danger' : 'warning'} /> },
    { key: 'reason', header: 'Reason', render: (r) => <span className="text-xs text-charcoal-light max-w-[200px] whitespace-normal block">{r.reason}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold">{formatINR(r.amount)}</span>, sortValue: (r) => r.amount, align: 'right' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge label={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Purchase Returns"
        subtitle="Returns to suppliers — full or partial"
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Return</button>}
      />
      <SearchInput value={search} onChange={setSearch} placeholder="Search invoice, supplier, product…" className="max-w-md mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(r) => r.id} emptyTitle="No purchase returns" emptyMessage="Record a return against a purchase invoice." />

      <Modal open={open} onClose={() => setOpen(false)} title="New Purchase Return">
        <div className="space-y-4">
          <Select label="Purchase Invoice" value={purchaseId} onChange={setPurchaseId} options={[{ value: '', label: 'Select purchase…' }, ...purchases.map((p) => ({ value: p.id, label: `${p.invoiceNumber} — ${p.supplierName} (${formatINR(p.total)})` }))]} />
          <Select label="Return Type" value={returnType} onChange={(v) => setReturnType(v as 'Full' | 'Partial')} options={['Partial', 'Full']} />
          {returnType === 'Partial' && (
            <FormField label="Return Amount (₹)">
              <input type="number" className="neo-input" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </FormField>
          )}
          <FormField label="Return Reason" required>
            <textarea className="neo-input min-h-[80px]" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Manufacturing defect, purity variance…" />
          </FormField>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!selectedPurchase || !reason.trim()}>Record Return</button>
        </div>
      </Modal>
    </div>
  )
}
