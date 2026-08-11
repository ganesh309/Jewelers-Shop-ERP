import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Eye } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { InvoicePreviewModal } from '../../components/InvoicePreview'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { Invoice } from '../../types/sales'

export default function Invoices() {
  const { invoices, currentBranch } = useErp()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [preview, setPreview] = useState<Invoice | null>(null)

  const filtered = useMemo(() => {
    return invoices.filter((i) => {
      const q = search.toLowerCase()
      const matchQ = q === '' || i.invoiceNumber.toLowerCase().includes(q) || i.customerName.toLowerCase().includes(q)
      const matchS = status === 'All' || i.status === status
      const matchB = currentBranch === 'All Branches' || i.branch === currentBranch
      return matchQ && matchS && matchB
    })
  }, [invoices, search, status, currentBranch])

  const columns: Column<Invoice>[] = [
    { key: 'no', header: 'Invoice', render: (i) => <span className="font-semibold text-charcoal">{i.invoiceNumber}</span>, sortValue: (i) => i.invoiceNumber },
    { key: 'date', header: 'Date', render: (i) => formatDate(i.date), sortValue: (i) => i.date },
    { key: 'customer', header: 'Customer', render: (i) => (
      <div><span className="font-medium">{i.customerName}</span><span className="block text-[11px] text-charcoal-muted">{i.customerPhone}</span></div>
    ), sortValue: (i) => i.customerName },
    { key: 'items', header: 'Items', render: (i) => i.items.map((it) => it.name).join(', '), align: 'left' },
    { key: 'total', header: 'Total', render: (i) => <span className="font-semibold">{formatINR(i.total)}</span>, sortValue: (i) => i.total, align: 'right' },
    { key: 'due', header: 'Due', render: (i) => i.due > 0 ? <span className="text-red-600 font-medium">{formatINR(i.due)}</span> : <span className="text-charcoal-muted">—</span>, sortValue: (i) => i.due, align: 'right' },
    { key: 'method', header: 'Payment', render: (i) => i.paymentMethod },
    { key: 'branch', header: 'Branch', render: (i) => i.branch },
    { key: 'status', header: 'Status', render: (i) => <StatusBadge label={i.status} /> },
    { key: 'actions', header: '', render: (i) => (
      <button className="neo-btn-ghost !p-2 !rounded-lg" onClick={(e) => { e.stopPropagation(); setPreview(i) }} title="Preview invoice"><Eye size={15} /></button>
    ) },
  ]

  return (
    <div>
      <PageHeader
        title="Invoices"
        subtitle={`${filtered.length} invoices · ${formatINR(filtered.reduce((s, i) => s + i.total, 0), { compact: true })} billed`}
        actions={<button className="neo-btn-primary" onClick={() => navigate('/pos')}><Plus size={16} /> Create Invoice</button>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search invoice no. or customer…" className="flex-1 max-w-md" />
        <Select value={status} onChange={setStatus} options={['All', 'Paid', 'Partial', 'Unpaid', 'Cancelled']} className="w-40" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(i) => i.id} onRowClick={setPreview} emptyTitle="No invoices found" emptyMessage="Generate your first invoice from the POS screen." />
      <InvoicePreviewModal invoice={preview} open={preview !== null} onClose={() => setPreview(null)} />
    </div>
  )
}
