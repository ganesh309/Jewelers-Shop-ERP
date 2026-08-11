import { ArrowUpFromLine, Banknote } from 'lucide-react'
import { PageHeader, KpiCard, StatusBadge, Avatar } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { Purchase } from '../../types/purchase'

export default function Payables() {
  const { purchases, suppliers, toast } = useErp()
  const duePurchases = purchases.filter((p) => p.outstanding > 0)
  const totalDue = duePurchases.reduce((s, p) => s + p.outstanding, 0)

  const columns: Column<Purchase>[] = [
    { key: 'supplier', header: 'Supplier', render: (p) => (
      <div className="flex items-center gap-3">
        <Avatar name={p.supplierName} size="sm" />
        <div><span className="font-semibold">{p.supplierName}</span><span className="block text-[11px] text-charcoal-muted">{suppliers.find((s) => s.id === p.supplierId)?.gstin ?? ''}</span></div>
      </div>
    ), sortValue: (p) => p.supplierName },
    { key: 'inv', header: 'Purchase Invoice', render: (p) => p.invoiceNumber },
    { key: 'date', header: 'Date', render: (p) => formatDate(p.date), sortValue: (p) => p.date },
    { key: 'total', header: 'Invoice Total', render: (p) => formatINR(p.total), sortValue: (p) => p.total, align: 'right' },
    { key: 'paid', header: 'Paid', render: (p) => <span className="text-emerald-700">{formatINR(p.paid)}</span>, align: 'right' },
    { key: 'due', header: 'Outstanding', render: (p) => <span className="font-bold text-red-600">{formatINR(p.outstanding)}</span>, sortValue: (p) => p.outstanding, align: 'right' },
    { key: 'status', header: 'Status', render: (p) => <StatusBadge label={p.status} /> },
    { key: 'action', header: '', render: (p) => (
      <button className="neo-btn-ghost !py-1.5 !px-3 text-xs" onClick={(e) => { e.stopPropagation(); toast(`Payment of ${formatINR(p.outstanding)} scheduled to ${p.supplierName}`) }}>
        <Banknote size={13} /> Pay
      </button>
    ) },
  ]

  return (
    <div>
      <PageHeader title="Payables" subtitle="Outstanding supplier dues by purchase invoice" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Total Payables" value={formatINR(totalDue, { compact: true })} icon={ArrowUpFromLine} accent="red" />
        <KpiCard label="Invoices Pending" value={String(duePurchases.length)} icon={ArrowUpFromLine} accent="neutral" />
        <KpiCard label="Suppliers Involved" value={String(new Set(duePurchases.map((p) => p.supplierId)).size)} icon={ArrowUpFromLine} accent="blue" />
      </div>
      <DataTable columns={columns} rows={duePurchases} rowKey={(p) => p.id} emptyTitle="No payables 🎉" emptyMessage="All supplier invoices are settled." />
    </div>
  )
}
