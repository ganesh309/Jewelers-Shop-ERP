import { useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Gem, Menu, Bell, ChevronDown, PanelLeftClose, PanelLeftOpen, X, Search, IndianRupee,
  CheckCheck, AlertTriangle, AlertOctagon, Info, CheckCircle2,
} from 'lucide-react'
import { navSections } from './nav'
import { useErp } from '../store/ErpContext'
import { Toasts } from '../components/Toasts'
import { UpdateRatesModal } from '../components/MetalRates'
import { Drawer } from '../components/Modal'
import { formatINR, timeAgo } from '../utils/format'

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  return (
    <>
      <div className={`flex items-center gap-3 px-5 h-16 shrink-0 ${collapsed ? 'justify-center px-2' : ''}`}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center text-white shadow-neo-gold shrink-0">
          <Gem size={18} />
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <p className="font-display font-bold text-charcoal tracking-wide">JSS JEWELERS</p>
            <p className="text-[10px] tracking-[0.3em] text-gold-600 font-semibold">ERP SUITE</p>
          </div>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-5">
        {navSections.map((section) => (
          <div key={section.label}>
            {!collapsed && <p className="section-label px-3 mb-1.5">{section.label}</p>}
            {collapsed && <div className="border-t border-ivory-300 mx-2 mb-2" />}
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 group ${
                      collapsed ? 'justify-center' : ''
                    } ${
                      isActive
                        ? 'bg-ivory-50 text-gold-700 shadow-neo-sm font-semibold'
                        : 'text-charcoal-light hover:text-gold-700 hover:bg-ivory-50/60'
                    }`
                  }
                >
                  <item.icon size={17} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </>
  )
}

const severityIcon = {
  info: <Info size={16} className="text-sky-600" />,
  warning: <AlertTriangle size={16} className="text-amber-600" />,
  critical: <AlertOctagon size={16} className="text-red-600" />,
  success: <CheckCircle2 size={16} className="text-emerald-600" />,
}

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [ratesOpen, setRatesOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const { currentBranch, setCurrentBranch, branches, notifications, markNotificationRead, markAllNotificationsRead, metalRates, products, customers } = useErp()

  const unread = notifications.filter((n) => !n.read).length
  const gold22 = metalRates.find((r) => r.purity === '22K')!

  const searchResults = useMemo(() => {
    if (search.trim().length < 2) return []
    const q = search.toLowerCase()
    const prods = products
      .filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
      .slice(0, 4)
      .map((p) => ({ label: p.name, sub: p.sku, path: `/products/${p.id}` }))
    const custs = customers
      .filter((c) => c.name.toLowerCase().includes(q) || c.phone.includes(q))
      .slice(0, 3)
      .map((c) => ({ label: c.name, sub: c.id, path: `/customer-360?id=${c.id}` }))
    return [...prods, ...custs]
  }, [search, products, customers])

  const today = new Date('2026-08-11').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col bg-ivory-100 border-r border-ivory-200/70 transition-all duration-300 sticky top-0 h-screen ${collapsed ? 'w-[68px]' : 'w-64'}`}>
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-charcoal/30 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-ivory-100 flex flex-col shadow-neo-lg animate-fade-in">
            <button className="absolute top-4 right-4 text-charcoal-muted" onClick={() => setMobileOpen(false)}><X size={18} /></button>
            <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-40 bg-ivory-100/90 backdrop-blur-md border-b border-ivory-200/70">
          <div className="flex items-center gap-3 px-4 md:px-6 h-16">
            <button className="lg:hidden neo-btn-ghost !p-2" onClick={() => setMobileOpen(true)}><Menu size={18} /></button>
            <button className="hidden lg:inline-flex neo-btn-ghost !p-2" onClick={() => setCollapsed(!collapsed)} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
              {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            </button>

            {/* Global search */}
            <div className="relative flex-1 max-w-md hidden sm:block">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, customers, SKU…"
                className="neo-input pl-10 !py-2"
              />
              {searchResults.length > 0 && (
                <div className="absolute top-full mt-2 left-0 right-0 neo-card !shadow-neo-lg p-2 z-50 animate-scale-in">
                  {searchResults.map((r) => (
                    <button
                      key={r.path + r.label}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-gold-50 transition-colors"
                      onClick={() => { navigate(r.path); setSearch('') }}
                    >
                      <span className="text-sm font-medium text-charcoal">{r.label}</span>
                      <span className="text-xs text-charcoal-muted ml-2">{r.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 sm:hidden" />

            {/* Metal rate shortcut */}
            <button className="hidden md:inline-flex neo-btn-ghost !py-2 text-xs" onClick={() => setRatesOpen(true)} title="Today's metal rates">
              <IndianRupee size={14} className="text-gold-600" />
              <span className="font-bold gold-text">22K {formatINR(gold22.rate)}/g</span>
            </button>

            {/* Branch selector */}
            <div className="relative hidden sm:block">
              <select
                value={currentBranch}
                onChange={(e) => setCurrentBranch(e.target.value)}
                className="neo-input !py-2 !pr-8 appearance-none cursor-pointer text-xs font-semibold !w-auto"
              >
                <option>All Branches</option>
                {branches.map((b) => (
                  <option key={b.id}>{b.name}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-muted pointer-events-none" />
            </div>

            {/* Notifications */}
            <button className="relative neo-btn-ghost !p-2.5" onClick={() => setNotifOpen(true)}>
              <Bell size={17} />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1">
                  {unread}
                </span>
              )}
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-white flex items-center justify-center text-xs font-bold shadow-neo-gold">SA</div>
              <div className="hidden xl:block leading-tight">
                <p className="text-[13px] font-semibold text-charcoal">Suprime Adhikari</p>
                <p className="text-[11px] text-charcoal-muted">Super Admin · {today}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-7 min-w-0">
          <Outlet />
        </main>

        <footer className="px-6 py-4 text-[11px] text-charcoal-muted border-t border-ivory-200/70">
          JSS Jewelers ERP — Demo build · All data shown is sample data for demonstration
        </footer>
      </div>

      {/* Notifications drawer */}
      <Drawer open={notifOpen} onClose={() => setNotifOpen(false)} title={<span>Notifications {unread > 0 && <span className="text-xs text-charcoal-muted font-normal">({unread} unread)</span>}</span>} width="max-w-md">
        <button className="neo-btn-ghost w-full mb-4 text-xs" onClick={markAllNotificationsRead}>
          <CheckCheck size={14} /> Mark all as read
        </button>
        <div className="space-y-2.5">
          {notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`w-full text-left neo-card-sm p-4 transition-all ${n.read ? 'opacity-65' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">{severityIcon[n.severity]}</div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-charcoal">{n.title}</p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" />}
                  </div>
                  <p className="text-xs text-charcoal-light mt-0.5">{n.message}</p>
                  <p className="text-[11px] text-charcoal-muted mt-1">{n.type} · {timeAgo(n.time)}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Drawer>

      <UpdateRatesModal open={ratesOpen} onClose={() => setRatesOpen(false)} />
      <Toasts />
    </div>
  )
}
