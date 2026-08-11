import { type ReactNode, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown, Search, ChevronDown, Inbox } from 'lucide-react'

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl md:text-[28px] font-semibold text-charcoal">{title}</h1>
        {subtitle && <p className="text-sm text-charcoal-muted mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}

export function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  trend,
  trendUp,
  accent,
}: {
  label: string
  value: string
  sub?: string
  icon: LucideIcon
  trend?: string
  trendUp?: boolean
  accent?: 'gold' | 'green' | 'red' | 'blue' | 'neutral'
}) {
  const accentClasses: Record<string, string> = {
    gold: 'text-gold-600 bg-gold-50',
    green: 'text-emerald-700 bg-emerald-50',
    red: 'text-red-700 bg-red-50',
    blue: 'text-sky-700 bg-sky-50',
    neutral: 'text-charcoal-light bg-ivory-200',
  }
  return (
    <div className="neo-card p-5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="section-label">{label}</p>
          <p className="text-[22px] font-bold text-charcoal mt-1.5 truncate">{value}</p>
          {sub && <p className="text-xs text-charcoal-muted mt-1">{sub}</p>}
          {trend && (
            <p className={`text-xs font-semibold mt-1.5 inline-flex items-center gap-1 ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
              {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {trend}
            </p>
          )}
        </div>
        <div className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center shadow-neo-sm ${accentClasses[accent ?? 'gold']}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  )
}

export function ChartCard({ title, subtitle, children, actions, className }: { title: string; subtitle?: string; children: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <div className={`neo-card p-5 ${className ?? ''}`}>
      <div className="flex items-start justify-between mb-4 gap-2">
        <div>
          <h3 className="font-semibold text-charcoal text-[15px]">{title}</h3>
          {subtitle && <p className="text-xs text-charcoal-muted mt-0.5">{subtitle}</p>}
        </div>
        {actions}
      </div>
      {children}
    </div>
  )
}

const badgeStyles: Record<string, string> = {
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  info: 'bg-sky-50 text-sky-700',
  gold: 'bg-gold-50 text-gold-700',
  neutral: 'bg-ivory-200 text-charcoal-light',
}

export function StatusBadge({ label, tone }: { label: string; tone?: keyof typeof badgeStyles }) {
  const auto: Record<string, keyof typeof badgeStyles> = {
    'In Stock': 'success', Paid: 'success', Active: 'success', Completed: 'success', Approved: 'success',
    Delivered: 'success', Done: 'success', Ready: 'success', Received: 'info', Confirmed: 'success',
    'Low Stock': 'warning', Partial: 'warning', Pending: 'warning', 'In Transit': 'info', 'On Leave': 'warning',
    'In Repair': 'gold', 'In Making': 'gold', Inspection: 'info', 'Quality Check': 'info', Sent: 'info', Draft: 'neutral',
    'Out of Stock': 'danger', Unpaid: 'danger', Overdue: 'danger', Cancelled: 'danger', Rejected: 'danger',
    Inactive: 'neutral', Discontinued: 'neutral', 'High Value': 'gold', New: 'info', Returning: 'neutral',
    Critical: 'danger', Warning: 'warning', Info: 'info', Platinum: 'info', Gold: 'gold', Silver: 'neutral',
    Design: 'neutral',
  }
  const t = tone ?? auto[label] ?? 'neutral'
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${badgeStyles[t]}`}>{label}</span>
}

export function SearchInput({ value, onChange, placeholder, className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={`relative ${className ?? ''}`}>
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? 'Search…'} className="neo-input pl-10" />
    </div>
  )
}

export function Select({ value, onChange, options, label, className }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] | string[]; label?: string; className?: string }) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  return (
    <label className={`block ${className ?? ''}`}>
      {label && <span className="text-xs font-semibold text-charcoal-light mb-1.5 block">{label}</span>}
      <div className="relative">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="neo-input appearance-none pr-9 cursor-pointer">
          {opts.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted pointer-events-none" />
      </div>
    </label>
  )
}

export function FormField({ label, required, children, hint, className }: { label: string; required?: boolean; children: ReactNode; hint?: string; className?: string }) {
  return (
    <label className={`block ${className ?? ''}`}>
      <span className="text-xs font-semibold text-charcoal-light mb-1.5 block">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
      {hint && <span className="text-[11px] text-charcoal-muted mt-1 block">{hint}</span>}
    </label>
  )
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="neo-card p-5 md:p-6">
      <h3 className="font-display text-lg font-semibold text-charcoal mb-4 pb-3 border-b border-ivory-200">{title}</h3>
      {children}
    </div>
  )
}

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="neo-inset p-1.5 rounded-2xl inline-flex gap-1 flex-wrap max-w-full overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`px-4 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${
            active === t ? 'bg-ivory-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted hover:text-charcoal'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

export function EmptyState({ title, message, action }: { title: string; message: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl neo-inset flex items-center justify-center mb-4">
        <Inbox size={26} className="text-gold-400" />
      </div>
      <h3 className="font-semibold text-charcoal">{title}</h3>
      <p className="text-sm text-charcoal-muted mt-1 max-w-sm">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

const avatarPalette = ['bg-gold-100 text-gold-800', 'bg-sky-100 text-sky-800', 'bg-emerald-100 text-emerald-800', 'bg-rose-100 text-rose-800', 'bg-violet-100 text-violet-800', 'bg-amber-100 text-amber-800']

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) % 997
  const sizes = { sm: 'w-8 h-8 text-[11px]', md: 'w-10 h-10 text-xs', lg: 'w-16 h-16 text-lg' }
  return (
    <div className={`${sizes[size]} ${avatarPalette[hash % avatarPalette.length]} rounded-full flex items-center justify-center font-bold shrink-0 shadow-neo-sm`}>
      {initials}
    </div>
  )
}

export function ProgressBar({ value, max, tone = 'gold' }: { value: number; max: number; tone?: 'gold' | 'green' | 'red' }) {
  const pct = Math.min(100, Math.round((value / (max || 1)) * 100))
  const colors = { gold: 'from-gold-300 to-gold-500', green: 'from-emerald-300 to-emerald-500', red: 'from-red-300 to-red-500' }
  return (
    <div className="neo-inset h-2.5 rounded-full overflow-hidden">
      <div className={`h-full rounded-full bg-gradient-to-r ${colors[tone]} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="neo-inset rounded-xl px-4 py-3">
      <p className="section-label">{label}</p>
      <p className="text-lg font-bold text-charcoal mt-0.5">{value}</p>
      {sub && <p className="text-[11px] text-charcoal-muted mt-0.5">{sub}</p>}
    </div>
  )
}

export function useTabState(initial: string): [string, (t: string) => void] {
  const [tab, setTab] = useState(initial)
  return [tab, setTab]
}
