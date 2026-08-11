import { ArrowDownToLine, Phone } from 'lucide-react'
import { PageHeader, KpiCard, StatusBadge, Avatar } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { Invoice } from '../../types/sales'

export default function Receivables() {
  const { invoices, customers, toast } = useErp()
  const dueInvoices = invoices.filter((i) => i.due > 0)
  const totalDue = dueInvoices.reduce((s, i) => s + i.due, 0)

  const columns: Column<Invoice>[] = [
    { key: 'customer', header: 'Customer', render: (i) => {
      const c = customers.find((x) => x.id === i.customerId)
      return (
        <div className="flex items-center gap-3">
          <Avatar name={i.customerName} size="sm" />
          <div><span className="font-semibold">{i.customerName}</span><span className="block text-[11px] text-charcoal-muted">{c?.phone ?? i.customerPhone}</span></div>
        </div>
      )
    }, sortValue: (i) => i.customerName },
    { key: 'inv', header: 'Invoice', render: (i) => i.invoiceNumber },
    { key: 'date', header: 'Invoice Date', render: (i) => formatDate(i.date), sortValue: (i) => i.date },
    { key: 'total', header: 'Invoice Total', render: (i) => formatINR(i.total), sortValue: (i) => i.total, align: 'right' },
    { key: 'paid', header: 'Paid', render: (i) => <span className="text-emerald-700">{formatINR(i.paid)}</span>, align: 'right' },
    { key: 'due', header: 'Due', render: (i) => <span className="font-bold text-red-600">{formatINR(i.due)}</span>, sortValue: (i) => i.due, align: 'right' },
    { key: 'age', header: 'Ageing', render: (i) => {
      const days = Math.floor((new Date('2026-08-11').getTime() - new Date(i.date).getTime()) / 86400000)
      return <StatusBadge label={`${days} days`} tone={days > 7 ? 'danger' : days > 3 ? 'warning' : 'info'} />
    } },
    { key: 'action', header: '', render: (i) => (
      <button className="neo-btn-ghost !py-1.5 !px-3 text-xs" onClick={(e) => { e.stopPropagation(); toast(`Payment reminder sent to ${i.customerName}`, 'info') }}>
        <Phone size={13} /> Remind
      </button>
    ) },
  ]

  return (
    <div>
      <PageHeader title="Receivables" subtitle="Outstanding customer dues by invoice" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label="Total Receivables" value={formatINR(totalDue)} icon={ArrowDownToLine} accent="red" />
        <KpiCard label="Invoices with Dues" value={String(dueInvoices.length)} icon={ArrowDownToLine} accent="neutral" />
        <KpiCard label="Oldest Due" value={dueInvoices.length ? formatDate(dueInvoices[dueInvoices.length - 1].date) : '—'} icon={ArrowDownToLine} accent="blue" />
      </div>
      <DataTable columns={columns} rows={dueInvoices} rowKey={(i) => i.id} emptyTitle="No receivables 🎉" emptyMessage="All customer invoices are fully paid." />
    </div>
  )
}
