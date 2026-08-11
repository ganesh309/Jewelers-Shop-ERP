import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, IndianRupee } from 'lucide-react'
import { PageHeader, SearchInput, Select, FormField, KpiCard } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDateTime } from '../../utils/format'
import type { Payment, PaymentMethod } from '../../types/sales'

export default function Payments() {
  const { payments, invoices, recordPayment } = useErp()
  const [params] = useSearchParams()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [invoiceNo, setInvoiceNo] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('UPI')

  useEffect(() => { if (params.get('new')) setOpen(true) }, [params])

  const dueInvoices = invoices.filter((i) => i.due > 0)
  const selectedInvoice = invoices.find((i) => i.invoiceNumber === invoiceNo)

  const filtered = payments.filter((p) => {
    const q = search.toLowerCase()
    return q === '' || p.invoiceNumber.toLowerCase().includes(q) || p.customerName.toLowerCase().includes(q) || p.reference.toLowerCase().includes(q)
  })

  const todayCollected = payments.filter((p) => p.date.startsWith('2026-08-11')).reduce((s, p) => s + p.amount, 0)

  const save = () => {
    if (!selectedInvoice) return
    const amt = Math.min(selectedInvoice.due, Number(amount) || selectedInvoice.due)
    recordPayment({
      date: new Date().toISOString(),
      invoiceNumber: selectedInvoice.invoiceNumber,
      customerName: selectedInvoice.customerName,
      amount: amt,
      method,
      reference: `${method.toUpperCase()}/${Math.floor(100000 + Math.random() * 899999)}`,
      branch: selectedInvoice.branch,
      receivedBy: 'Debasish Ghosh',
    })
    setOpen(false); setInvoiceNo(''); setAmount('')
  }

  const columns: Column<Payment>[] = [
    { key: 'id', header: 'Payment ID', render: (p) => <span className="font-semibold">{p.id}</span> },
    { key: 'date', header: 'Date', render: (p) => formatDateTime(p.date), sortValue: (p) => p.date },
    { key: 'inv', header: 'Invoice', render: (p) => p.invoiceNumber },
    { key: 'customer', header: 'Customer', render: (p) => <span className="font-medium">{p.customerName}</span>, sortValue: (p) => p.customerName },
    { key: 'amount', header: 'Amount', render: (p) => <span className="font-semibold text-emerald-700">{formatINR(p.amount)}</span>, sortValue: (p) => p.amount, align: 'right' },
    { key: 'method', header: 'Method', render: (p) => p.method },
    { key: 'ref', header: 'Reference', render: (p) => <span className="text-xs text-charcoal-muted">{p.reference}</span> },
    { key: 'branch', header: 'Branch', render: (p) => p.branch },
    { key: 'by', header: 'Received By', render: (p) => p.receivedBy },
  ]

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Collections against invoices"
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Record Payment</button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Collected Today" value={formatINR(todayCollected)} icon={IndianRupee} accent="green" />
        <KpiCard label="Collected This Month" value={formatINR(payments.reduce((s, p) => s + p.amount, 0), { compact: true })} icon={IndianRupee} accent="gold" />
        <KpiCard label="Pending Dues" value={formatINR(dueInvoices.reduce((s, i) => s + i.due, 0))} icon={IndianRupee} sub={`${dueInvoices.length} invoices`} accent="red" />
      </div>
      <SearchInput value={search} onChange={setSearch} placeholder="Search invoice, customer, reference…" className="max-w-md mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(p) => p.id} emptyTitle="No payments found" emptyMessage="Record a payment to see it listed here." />

      <Modal open={open} onClose={() => setOpen(false)} title="Record Payment">
        <div className="space-y-4">
          <Select label="Invoice with Dues" value={invoiceNo} onChange={setInvoiceNo} options={[{ value: '', label: 'Select invoice…' }, ...dueInvoices.map((i) => ({ value: i.invoiceNumber, label: `${i.invoiceNumber} — ${i.customerName} (due ${formatINR(i.due)})` }))]} />
          {selectedInvoice && (
            <div className="neo-inset rounded-xl p-3 text-sm flex justify-between">
              <span className="text-charcoal-light">Outstanding due</span>
              <span className="font-bold text-red-600">{formatINR(selectedInvoice.due)}</span>
            </div>
          )}
          <FormField label="Amount" hint="Leave blank to collect full due">
            <input type="number" className="neo-input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={selectedInvoice ? String(selectedInvoice.due) : '0'} />
          </FormField>
          <Select label="Payment Method" value={method} onChange={(v) => setMethod(v as PaymentMethod)} options={['Cash', 'UPI', 'Card', 'Bank Transfer', 'Cheque']} />
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!selectedInvoice}>Record Payment</button>
        </div>
      </Modal>
    </div>
  )
}
