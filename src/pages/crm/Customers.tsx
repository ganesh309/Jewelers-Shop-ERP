import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge, Avatar } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { NewCustomerModal } from '../sales/Pos'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { Customer } from '../../types/customer'

export default function Customers() {
  const { customers, addCustomer, currentBranch } = useErp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All Customers')
  const [newOpen, setNewOpen] = useState(false)

  useEffect(() => { if (params.get('new')) setNewOpen(true) }, [params])

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const q = search.toLowerCase()
      if (q && !c.name.toLowerCase().includes(q) && !c.phone.includes(q) && !c.id.toLowerCase().includes(q)) return false
      if (currentBranch !== 'All Branches' && c.branch !== currentBranch) return false
      switch (filter) {
        case 'New': return c.segment === 'New'
        case 'Returning': return c.segment === 'Returning'
        case 'High Value': return c.segment === 'High Value'
        case 'Outstanding': return c.outstanding > 0
        case 'Birthday (Aug)': return c.birthday.slice(5, 7) === '08'
        case 'Anniversary (Aug)': return c.anniversary.slice(5, 7) === '08'
        default: return true
      }
    })
  }, [customers, search, filter, currentBranch])

  const columns: Column<Customer>[] = [
    { key: 'customer', header: 'Customer', render: (c) => (
      <div className="flex items-center gap-3">
        <Avatar name={c.name} size="sm" />
        <div><span className="font-semibold text-charcoal">{c.name}</span><span className="block text-[11px] text-charcoal-muted">{c.id}</span></div>
      </div>
    ), sortValue: (c) => c.name },
    { key: 'phone', header: 'Phone', render: (c) => c.phone },
    { key: 'spending', header: 'Total Spending', render: (c) => <span className="font-semibold">{formatINR(c.totalSpending)}</span>, sortValue: (c) => c.totalSpending, align: 'right' },
    { key: 'orders', header: 'Orders', render: (c) => String(c.orders), sortValue: (c) => c.orders, align: 'center' },
    { key: 'outstanding', header: 'Outstanding', render: (c) => c.outstanding > 0 ? <span className="text-red-600 font-semibold">{formatINR(c.outstanding)}</span> : <span className="text-charcoal-muted">—</span>, sortValue: (c) => c.outstanding, align: 'right' },
    { key: 'points', header: 'Loyalty', render: (c) => <div className="text-xs"><span className="font-semibold">{c.loyaltyPoints.toLocaleString('en-IN')} pts</span><span className="block"><StatusBadge label={c.loyaltyTier} /></span></div>, sortValue: (c) => c.loyaltyPoints },
    { key: 'last', header: 'Last Purchase', render: (c) => c.lastPurchase === '—' ? '—' : formatDate(c.lastPurchase), sortValue: (c) => c.lastPurchase },
    { key: 'segment', header: 'Segment', render: (c) => <StatusBadge label={c.segment} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle={`${filtered.length} customers · lifetime value ${formatINR(filtered.reduce((s, c) => s + c.totalSpending, 0), { compact: true })}`}
        actions={<button className="neo-btn-primary" onClick={() => setNewOpen(true)}><Plus size={16} /> New Customer</button>}
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search name, phone, customer ID…" className="flex-1 max-w-md" />
        <Select value={filter} onChange={setFilter} options={['All Customers', 'New', 'Returning', 'High Value', 'Outstanding', 'Birthday (Aug)', 'Anniversary (Aug)']} className="w-52" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(c) => c.id} onRowClick={(c) => navigate(`/customer-360?id=${c.id}`)} emptyTitle="No customers found" emptyMessage="Add your first customer to start building the CRM." />
      <NewCustomerModal open={newOpen} onClose={() => setNewOpen(false)} addCustomer={addCustomer} />
    </div>
  )
}
