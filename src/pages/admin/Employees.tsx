import { useState } from 'react'
import { PageHeader, SearchInput, Select, StatusBadge, Avatar, ProgressBar, Stat } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Drawer } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { Employee } from '../../types/admin'

export default function Employees() {
  const { employees, invoices, toast } = useErp()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All Roles')
  const [selected, setSelected] = useState<Employee | null>(null)

  const filtered = employees.filter((e) => {
    const q = search.toLowerCase()
    const matchQ = q === '' || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q)
    return matchQ && (role === 'All Roles' || e.role === role)
  })

  const columns: Column<Employee>[] = [
    { key: 'name', header: 'Employee', render: (e) => (
      <div className="flex items-center gap-3">
        <Avatar name={e.name} size="sm" />
        <div><span className="font-semibold">{e.name}</span><span className="block text-[11px] text-charcoal-muted">{e.email}</span></div>
      </div>
    ), sortValue: (e) => e.name },
    { key: 'role', header: 'Role', render: (e) => <StatusBadge label={e.role} tone={e.role === 'Super Admin' || e.role === 'Owner' ? 'gold' : 'info'} /> },
    { key: 'branch', header: 'Branch', render: (e) => e.branch },
    { key: 'phone', header: 'Phone', render: (e) => e.phone },
    { key: 'joined', header: 'Joined', render: (e) => formatDate(e.joinedDate), sortValue: (e) => e.joinedDate },
    { key: 'sales', header: 'Sales (Aug)', render: (e) => e.target > 0 ? <span className="font-semibold">{formatINR(e.salesThisMonth, { compact: true })}</span> : <span className="text-charcoal-muted">—</span>, sortValue: (e) => e.salesThisMonth, align: 'right' },
    { key: 'status', header: 'Status', render: (e) => <StatusBadge label={e.status} /> },
  ]

  const empInvoices = selected ? invoices.filter((i) => i.employee === selected.name) : []

  return (
    <div>
      <PageHeader
        title="Employees"
        subtitle={`${employees.length} team members across 3 branches`}
        actions={<button className="neo-btn-primary" onClick={() => toast('Employee onboarding form opened', 'info')}>+ Add Employee</button>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search name or email…" className="flex-1 max-w-md" />
        <Select value={role} onChange={setRole} options={['All Roles', 'Super Admin', 'Owner', 'Manager', 'Sales Executive', 'Accountant', 'Inventory Manager', 'Cashier']} className="w-48" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(e) => e.id} onRowClick={setSelected} emptyTitle="No employees found" emptyMessage="Adjust your filters to see team members." />

      <Drawer open={selected !== null} onClose={() => setSelected(null)} title={selected?.name ?? ''} width="max-w-lg">
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar name={selected.name} size="lg" />
              <div>
                <p className="font-display text-xl font-semibold text-charcoal">{selected.name}</p>
                <p className="text-sm text-charcoal-muted">{selected.id} · {selected.branch} branch</p>
                <div className="flex gap-2 mt-1.5">
                  <StatusBadge label={selected.role} tone="gold" />
                  <StatusBadge label={selected.status} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Phone" value={<span className="text-sm">{selected.phone}</span>} />
              <Stat label="Joined" value={<span className="text-sm">{formatDate(selected.joinedDate)}</span>} />
            </div>
            {selected.target > 0 && (
              <div className="neo-card-sm p-5">
                <p className="font-semibold text-charcoal mb-3">Sales Performance — August</p>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-charcoal-light">{formatINR(selected.salesThisMonth)} of {formatINR(selected.target)}</span>
                  <span className="font-bold gold-text">{Math.round((selected.salesThisMonth / selected.target) * 100)}%</span>
                </div>
                <ProgressBar value={selected.salesThisMonth} max={selected.target} />
                <p className="text-xs text-charcoal-muted mt-3">{selected.invoicesThisMonth} invoices billed this month</p>
              </div>
            )}
            <div>
              <p className="font-semibold text-charcoal mb-3">Recent Invoices</p>
              {empInvoices.length === 0 ? (
                <p className="text-sm text-charcoal-muted">No invoices billed by this employee.</p>
              ) : (
                <div className="space-y-2.5">
                  {empInvoices.slice(0, 5).map((i) => (
                    <div key={i.id} className="neo-inset rounded-xl px-4 py-3 flex justify-between items-center">
                      <div>
                        <p className="text-sm font-semibold">{i.invoiceNumber}</p>
                        <p className="text-[11px] text-charcoal-muted">{i.customerName} · {formatDate(i.date)}</p>
                      </div>
                      <p className="text-sm font-bold">{formatINR(i.total)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
