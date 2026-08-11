import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader, SearchInput, StatusBadge, FormField, Select } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { SalesReturn } from '../../types/sales'

export default function SalesReturns() {
  const { salesReturns, invoices, addSalesReturn } = useErp()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [invoiceNo, setInvoiceNo] = useState('')
  const [reason, setReason] = useState('')

  const filtered = salesReturns.filter((r) => {
    const q = search.toLowerCase()
    return q === '' || r.invoiceNumber.toLowerCase().includes(q) || r.customerName.toLowerCase().includes(q) || r.product.toLowerCase().includes(q)
  })

  const selectedInvoice = invoices.find((i) => i.invoiceNumber === invoiceNo)

  const save = () => {
    if (!selectedInvoice || !reason.trim()) return
    addSalesReturn({
      id: genId('SRET'),
      date: new Date().toISOString().slice(0, 10),
      invoiceNumber: selectedInvoice.invoiceNumber,
      customerName: selectedInvoice.customerName,
      product: selectedInvoice.items[0]?.name ?? '',
      sku: selectedInvoice.items[0]?.sku ?? '',
      reason,
      amount: selectedInvoice.total,
      status: 'Pending',
    })
    setOpen(false); setInvoiceNo(''); setReason('')
  }

  const columns: Column<SalesReturn>[] = [
    { key: 'id', header: 'Return ID', render: (r) => <span className="font-semibold">{r.id}</span> },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date), sortValue: (r) => r.date },
    { key: 'inv', header: 'Invoice', render: (r) => r.invoiceNumber },
    { key: 'customer', header: 'Customer', render: (r) => <span className="font-medium">{r.customerName}</span>, sortValue: (r) => r.customerName },
    { key: 'product', header: 'Product', render: (r) => <div>{r.product}<span className="block text-[11px] text-charcoal-muted">{r.sku}</span></div> },
    { key: 'reason', header: 'Reason', render: (r) => <span className="text-charcoal-light text-xs max-w-[220px] whitespace-normal block">{r.reason}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold">{formatINR(r.amount)}</span>, sortValue: (r) => r.amount, align: 'right' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge label={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Sales Returns"
        subtitle="Returns and exchanges against sales invoices"
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Return</button>}
      />
      <SearchInput value={search} onChange={setSearch} placeholder="Search invoice, customer, product…" className="max-w-md mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(r) => r.id} emptyTitle="No sales returns" emptyMessage="Record a return against an invoice to see it here." />

      <Modal open={open} onClose={() => setOpen(false)} title="New Sales Return">
        <div className="space-y-4">
          <Select label="Sales Invoice" value={invoiceNo} onChange={setInvoiceNo} options={[{ value: '', label: 'Select invoice…' }, ...invoices.map((i) => ({ value: i.invoiceNumber, label: `${i.invoiceNumber} — ${i.customerName} (${formatINR(i.total)})` }))]} />
          {selectedInvoice && (
            <div className="neo-inset rounded-xl p-3 text-xs text-charcoal-light">
              {selectedInvoice.items.map((it) => it.name).join(', ')} · {formatINR(selectedInvoice.total)}
            </div>
          )}
          <FormField label="Return Reason" required>
            <textarea className="neo-input min-h-[80px]" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Size mismatch, defect within return window…" />
          </FormField>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!selectedInvoice || !reason.trim()}>Record Return</button>
        </div>
      </Modal>
    </div>
  )
}
