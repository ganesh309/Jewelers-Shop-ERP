import { MapPin, Phone, Users, Boxes, ShoppingBag, Wallet, FileBarChart, UserCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHeader, StatusBadge, ProgressBar } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR } from '../../utils/format'

export default function Branches() {
  const { branches, setCurrentBranch, toast } = useErp()
  const navigate = useNavigate()
  const maxSales = Math.max(...branches.map((b) => b.salesThisMonth))

  return (
    <div>
      <PageHeader title="Branches" subtitle="Multi-branch operations — Durgapur · Kolkata · Asansol" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {branches.map((b) => (
          <div key={b.id} className="neo-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-charcoal">{b.name}</h3>
                <p className="text-xs text-charcoal-muted">{b.code} · Manager: {b.manager}</p>
              </div>
              <StatusBadge label={b.status} />
            </div>
            <div className="space-y-1.5 text-xs text-charcoal-light mb-5">
              <p className="flex items-center gap-2"><MapPin size={13} className="text-gold-500 shrink-0" /> {b.address}</p>
              <p className="flex items-center gap-2"><Phone size={13} className="text-gold-500 shrink-0" /> {b.phone}</p>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-charcoal-muted">Sales — August</span>
                <span className="font-bold gold-text">{formatINR(b.salesThisMonth, { compact: true })}</span>
              </div>
              <ProgressBar value={b.salesThisMonth} max={maxSales} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Boxes, label: 'Stock Value', value: formatINR(b.stockValue, { compact: true }) },
                { icon: ShoppingBag, label: 'Purchases', value: formatINR(b.purchasesThisMonth, { compact: true }) },
                { icon: Users, label: 'Employees', value: String(b.employees) },
                { icon: UserCircle, label: 'Customers', value: String(b.customers) },
                { icon: Wallet, label: 'Cash Balance', value: formatINR(b.cashBalance, { compact: true }) },
              ].map((s) => (
                <div key={s.label} className="neo-inset rounded-xl p-3 flex items-center gap-2.5">
                  <s.icon size={15} className="text-gold-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-charcoal-muted font-semibold">{s.label}</p>
                    <p className="text-sm font-bold text-charcoal truncate">{s.value}</p>
                  </div>
                </div>
              ))}
              <button
                className="neo-inset rounded-xl p-3 flex items-center gap-2.5 hover:bg-gold-50/60 transition-colors text-left"
                onClick={() => { setCurrentBranch(b.name); toast(`Branch context switched to ${b.name}`, 'info'); navigate('/reports/sales') }}
              >
                <FileBarChart size={15} className="text-gold-500 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-charcoal-muted font-semibold">Reports</p>
                  <p className="text-sm font-bold text-gold-700">View →</p>
                </div>
              </button>
            </div>

            <button
              className="neo-btn-ghost w-full mt-4 text-xs"
              onClick={() => { setCurrentBranch(b.name); toast(`Now viewing ${b.name} branch data`, 'info') }}
            >
              Switch to this branch
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
