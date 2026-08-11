import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge, Avatar } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import type { AuditLog } from '../../types/admin'

export default function AuditLogs() {
  const { auditLogs } = useErp()
  const [search, setSearch] = useState('')
  const [user, setUser] = useState('All Users')
  const [module, setModule] = useState('All Modules')
  const [severity, setSeverity] = useState('All Severity')

  const users = ['All Users', ...new Set(auditLogs.map((l) => l.user))]
  const modules = ['All Modules', ...new Set(auditLogs.map((l) => l.module))]

  const filtered = useMemo(() => {
    return auditLogs.filter((l) => {
      const q = search.toLowerCase()
      if (q && !l.action.toLowerCase().includes(q) && !l.detail.toLowerCase().includes(q) && !l.user.toLowerCase().includes(q)) return false
      if (user !== 'All Users' && l.user !== user) return false
      if (module !== 'All Modules' && l.module !== module) return false
      if (severity !== 'All Severity' && l.severity !== severity) return false
      return true
    })
  }, [auditLogs, search, user, module, severity])

  const columns: Column<AuditLog>[] = [
    { key: 'user', header: 'User', render: (l) => (
      <div className="flex items-center gap-3">
        <Avatar name={l.user} size="sm" />
        <div><span className="font-semibold">{l.user}</span><span className="block text-[11px] text-charcoal-muted">{l.role}</span></div>
      </div>
    ), sortValue: (l) => l.user },
    { key: 'action', header: 'Action', render: (l) => <span className="font-medium">{l.action}</span>, sortValue: (l) => l.action },
    { key: 'module', header: 'Module', render: (l) => <StatusBadge label={l.module} tone="neutral" /> },
    { key: 'detail', header: 'Detail', render: (l) => (
      <div className="max-w-[320px] whitespace-normal">
        <span className="text-xs text-charcoal-light">{l.detail}</span>
        {l.before && l.after && (
          <span className="flex items-center gap-1.5 text-xs mt-1">
            <span className="bg-red-50 text-red-600 rounded px-1.5 py-0.5 line-through">{l.before}</span>
            <ArrowRight size={11} className="text-charcoal-muted" />
            <span className="bg-emerald-50 text-emerald-700 rounded px-1.5 py-0.5 font-semibold">{l.after}</span>
          </span>
        )}
      </div>
    ) },
    { key: 'date', header: 'Date & Time', render: (l) => <div className="text-xs">{l.date}<span className="block text-charcoal-muted">{l.time}</span></div>, sortValue: (l) => `${l.date} ${l.time}` },
    { key: 'severity', header: 'Severity', render: (l) => <StatusBadge label={l.severity} /> },
  ]

  return (
    <div>
      <PageHeader title="Audit Logs" subtitle="Every sensitive action is tracked — rates, invoices, stock, users" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search actions…" className="col-span-2 md:col-span-1" />
        <Select value={user} onChange={setUser} options={users} />
        <Select value={module} onChange={setModule} options={modules} />
        <Select value={severity} onChange={setSeverity} options={['All Severity', 'Info', 'Warning', 'Critical']} />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(l) => l.id} pageSize={10} emptyTitle="No audit entries" emptyMessage="Actions across the ERP are recorded here automatically." />
    </div>
  )
}
