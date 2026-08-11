import { useState } from 'react'
import { PageHeader, SearchInput, Select, StatusBadge } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { PurchaseOrder } from '../../types/purchase'

export default function PurchaseOrders() {
  const { purchaseOrders, toast } = useErp()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  const filtered = purchaseOrders.filter((po) => {
    const q = search.toLowerCase()
    const matchQ = q === '' || po.poNumber.toLowerCase().includes(q) || po.supplierName.toLowerCase().includes(q)
    return matchQ && (status === 'All' || po.status === status)
  })

  const columns: Column<PurchaseOrder>[] = [
    { key: 'po', header: 'PO Number', render: (p) => <span className="font-semibold">{p.poNumber}</span>, sortValue: (p) => p.poNumber },
    { key: 'date', header: 'Date', render: (p) => formatDate(p.date), sortValue: (p) => p.date },
    { key: 'supplier', header: 'Supplier', render: (p) => <span className="font-medium">{p.supplierName}</span>, sortValue: (p) => p.supplierName },
    { key: 'items', header: 'Line Items', render: (p) => String(p.items), align: 'center' },
    { key: 'delivery', header: 'Expected Delivery', render: (p) => formatDate(p.expectedDelivery), sortValue: (p) => p.expectedDelivery },
    { key: 'total', header: 'Value', render: (p) => <span className="font-semibold">{formatINR(p.total)}</span>, sortValue: (p) => p.total, align: 'right' },
    { key: 'status', header: 'Status', render: (p) => <StatusBadge label={p.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Purchase Orders"
        subtitle={`${purchaseOrders.length} orders · ${formatINR(purchaseOrders.reduce((s, p) => s + p.total, 0), { compact: true })} committed`}
        actions={<button className="neo-btn-primary" onClick={() => toast('New PO drafted — PO/2026/0115', 'info')}>+ New PO</button>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search PO number or supplier…" className="flex-1 max-w-md" />
        <Select value={status} onChange={setStatus} options={['All', 'Draft', 'Sent', 'Confirmed', 'Received', 'Cancelled']} className="w-40" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(p) => p.id} emptyTitle="No purchase orders" emptyMessage="Draft a PO to send to a supplier." />
    </div>
  )
}
