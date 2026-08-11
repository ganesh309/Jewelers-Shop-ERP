import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Phone, Mail, MapPin, Cake, Heart, MessageCircle } from 'lucide-react'
import { PageHeader, Select, StatusBadge, Avatar, Stat, Tabs } from '../../components/ui'
import { Timeline } from '../../components/Timeline'
import { InvoicePreviewModal } from '../../components/InvoicePreview'
import { useErp } from '../../store/ErpContext'
import { ownedItems, communications } from '../../data/customers'
import { formatINR, formatDate } from '../../utils/format'
import type { Invoice } from '../../types/sales'

const TABS = ['Purchase History', 'Invoices', 'Payments', 'Returns', 'Repairs', 'Exchanges', 'Jewellery Owned', 'Wishlist', 'Complaints', 'Communication']

export default function Customer360() {
  const [params, setParams] = useSearchParams()
  const { customers, invoices, payments, salesReturns, repairs, exchanges } = useErp()
  const id = params.get('id') ?? 'CUS-1024'
  const customer = customers.find((c) => c.id === id) ?? customers[0]
  const [tab, setTab] = useState('Purchase History')
  const [preview, setPreview] = useState<Invoice | null>(null)

  const custInvoices = useMemo(() => invoices.filter((i) => i.customerId === customer.id), [invoices, customer.id])
  const custPayments = payments.filter((p) => p.customerName === customer.name)
  const custReturns = salesReturns.filter((r) => r.customerName === customer.name)
  const custRepairs = repairs.filter((r) => r.customerId === customer.id)
  const custExchanges = exchanges.filter((e) => e.customerId === customer.id)
  const custItems = ownedItems.filter((o) => o.customerId === customer.id)
  const custComms = communications[customer.id] ?? []

  return (
    <div>
      <PageHeader
        title="Customer 360°"
        subtitle="Complete relationship view across purchases, services and communication"
        actions={
          <Select
            value={customer.id}
            onChange={(v) => setParams({ id: v })}
            options={customers.map((c) => ({ value: c.id, label: `${c.name} (${c.id})` }))}
            className="w-64"
          />
        }
      />

      {/* Header card */}
      <div className="neo-card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <Avatar name={customer.name} size="lg" />
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="font-display text-2xl font-semibold text-charcoal">{customer.name}</h2>
              <StatusBadge label={customer.segment} />
              <StatusBadge label={`${customer.loyaltyTier} Member`} tone="gold" />
            </div>
            <p className="text-sm text-charcoal-muted mt-1">Customer ID: {customer.id} · Joined {formatDate(customer.joinedDate)} · {customer.branch} branch</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-charcoal-light">
              <span className="inline-flex items-center gap-1.5"><Phone size={13} className="text-gold-500" /> {customer.phone}</span>
              <span className="inline-flex items-center gap-1.5"><Mail size={13} className="text-gold-500" /> {customer.email}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-gold-500" /> {customer.address}, {customer.city}</span>
              {customer.birthday && <span className="inline-flex items-center gap-1.5"><Cake size={13} className="text-gold-500" /> {formatDate(customer.birthday)}</span>}
              {customer.anniversary && <span className="inline-flex items-center gap-1.5"><Heart size={13} className="text-gold-500" /> {formatDate(customer.anniversary)}</span>}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
          <Stat label="Total Purchase" value={formatINR(customer.totalSpending)} />
          <Stat label="Orders" value={customer.orders} />
          <Stat label="Last Purchase" value={customer.lastPurchase === '—' ? '—' : formatDate(customer.lastPurchase)} />
          <Stat label="Outstanding" value={<span className={customer.outstanding > 0 ? 'text-red-600' : ''}>{formatINR(customer.outstanding)}</span>} />
          <Stat label="Loyalty Points" value={customer.loyaltyPoints.toLocaleString('en-IN')} sub={`worth ${formatINR(customer.loyaltyPoints)}`} />
        </div>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'Purchase History' && (
          <div className="neo-card p-6">
            {custInvoices.length === 0 ? (
              <p className="text-sm text-charcoal-muted text-center py-8">No purchases yet. Bill this customer from the POS to see history here.</p>
            ) : (
              <div className="space-y-3">
                {custInvoices.map((inv) => (
                  <div key={inv.id} className="neo-inset rounded-xl p-4 flex items-center gap-4 flex-wrap">
                    {inv.items[0] && <img src={inv.items[0].image} alt="" className="w-12 h-12 rounded-lg" />}
                    <div className="flex-1 min-w-[180px]">
                      <p className="text-sm font-semibold text-charcoal">{inv.items.map((i) => i.name).join(', ')}</p>
                      <p className="text-[11px] text-charcoal-muted">{inv.invoiceNumber} · {formatDate(inv.date)} · {inv.branch}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-charcoal">{formatINR(inv.total)}</p>
                      <StatusBadge label={inv.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'Invoices' && (
          <div className="neo-card p-6 space-y-3">
            {custInvoices.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No invoices for this customer.</p>}
            {custInvoices.map((inv) => (
              <button key={inv.id} onClick={() => setPreview(inv)} className="w-full neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3 hover:bg-gold-50/50 transition-colors">
                <div className="text-left">
                  <p className="text-sm font-semibold text-charcoal">{inv.invoiceNumber}</p>
                  <p className="text-[11px] text-charcoal-muted">{formatDate(inv.date)} · {inv.paymentMethod}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatINR(inv.total)}</p>
                  {inv.due > 0 && <p className="text-[11px] text-red-600 font-medium">due {formatINR(inv.due)}</p>}
                </div>
              </button>
            ))}
          </div>
        )}

        {tab === 'Payments' && (
          <div className="neo-card p-6 space-y-3">
            {custPayments.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No payments recorded.</p>}
            {custPayments.map((p) => (
              <div key={p.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{formatINR(p.amount)} via {p.method}</p>
                  <p className="text-[11px] text-charcoal-muted">{formatDate(p.date)} · {p.invoiceNumber} · {p.reference}</p>
                </div>
                <StatusBadge label="Received" tone="success" />
              </div>
            ))}
          </div>
        )}

        {tab === 'Returns' && (
          <div className="neo-card p-6 space-y-3">
            {custReturns.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No returns from this customer.</p>}
            {custReturns.map((r) => (
              <div key={r.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{r.product} ({r.sku})</p>
                  <p className="text-[11px] text-charcoal-muted">{formatDate(r.date)} · {r.reason}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatINR(r.amount)}</p>
                  <StatusBadge label={r.status} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Repairs' && (
          <div className="neo-card p-6 space-y-3">
            {custRepairs.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No repair tickets for this customer.</p>}
            {custRepairs.map((r) => (
              <div key={r.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{r.id} — {r.product}</p>
                  <p className="text-[11px] text-charcoal-muted">{r.problem} · received {formatDate(r.receivedDate)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatINR(r.estimatedCost)}</p>
                  <StatusBadge label={r.status} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Exchanges' && (
          <div className="neo-card p-6 space-y-3">
            {custExchanges.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No exchange history.</p>}
            {custExchanges.map((e) => (
              <div key={e.id} className="neo-inset rounded-xl px-4 py-3">
                <p className="text-sm font-semibold text-charcoal">{e.oldItem} → {e.newItem}</p>
                <p className="text-[11px] text-charcoal-muted mt-0.5">{formatDate(e.date)} · exchange value {formatINR(e.exchangeValue)} · paid {formatINR(Math.max(0, e.payableAmount))}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'Jewellery Owned' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {custItems.length === 0 && <div className="neo-card p-8 text-center text-sm text-charcoal-muted lg:col-span-2">Item-level ownership history appears here after the first purchase.</div>}
            {custItems.map((item) => (
              <div key={item.id} className="neo-card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-charcoal">{item.productName} — {item.sku}</p>
                    <p className="text-xs text-charcoal-muted mt-1">
                      Weight: {item.weight}g{item.diamondCarat ? ` · Diamond: ${item.diamondCarat}ct` : ''} · Purchased {formatDate(item.purchaseDate)}
                    </p>
                  </div>
                  <p className="font-bold gold-text">{formatINR(item.purchasePrice)}</p>
                </div>
                <Timeline
                  items={item.timeline.map((t) => ({
                    title: t.event,
                    date: formatDate(t.date),
                    note: t.note,
                    tone: t.event === 'Purchase' ? 'gold' : t.event === 'Repair' ? 'blue' : t.event === 'Exchange' ? 'green' : 'red',
                  }))}
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'Wishlist' && (
          <div className="neo-card p-6">
            <div className="space-y-3">
              {[
                { name: 'Diamond Stud Earrings', sku: 'DE-2210', price: 115000, note: 'Interested for spouse — anniversary gift' },
                { name: 'Kada Gold Bangle', sku: 'GB-5520', price: 165000, note: 'Asked to notify when new designs arrive' },
              ].map((w) => (
                <div key={w.sku} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{w.name} ({w.sku})</p>
                    <p className="text-[11px] text-charcoal-muted">{w.note}</p>
                  </div>
                  <p className="text-sm font-bold gold-text">{formatINR(w.price)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Complaints' && (
          <div className="neo-card p-6">
            <div className="neo-inset rounded-xl px-4 py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-charcoal">Delay in repair delivery — resolved</p>
                <StatusBadge label="Completed" />
              </div>
              <p className="text-[11px] text-charcoal-muted mt-1">18 Jul 2026 · REP-2214 took one extra day; goodwill polish offered on next visit. Handled by Sunita Devi.</p>
            </div>
            <p className="text-xs text-charcoal-muted mt-4 text-center">No open complaints 🎉</p>
          </div>
        )}

        {tab === 'Communication' && (
          <div className="neo-card p-6 space-y-3">
            {custComms.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No communication logged yet.</p>}
            {custComms.map((c) => (
              <div key={c.id} className="neo-inset rounded-xl px-4 py-3 flex items-start gap-3">
                <MessageCircle size={16} className="text-gold-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-charcoal">{c.note}</p>
                  <p className="text-[11px] text-charcoal-muted mt-0.5">{c.channel} · {formatDate(c.date)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <InvoicePreviewModal invoice={preview} open={preview !== null} onClose={() => setPreview(null)} />
    </div>
  )
}
