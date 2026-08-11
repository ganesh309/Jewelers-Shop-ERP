import { useState } from 'react'
import { Plus, Phone, Mail, MapPin, Landmark } from 'lucide-react'
import { PageHeader, SearchInput, StatusBadge, Avatar, FormField, Stat } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Drawer, Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { Supplier } from '../../types/purchase'

export default function Suppliers() {
  const { suppliers, purchases, purchaseReturns, addSupplier } = useErp()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Supplier | null>(null)
  const [newOpen, setNewOpen] = useState(false)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [phone, setPhone] = useState('')
  const [gstin, setGstin] = useState('')

  const filtered = suppliers.filter((s) => {
    const q = search.toLowerCase()
    return q === '' || s.name.toLowerCase().includes(q) || s.gstin.toLowerCase().includes(q) || s.contactPerson.toLowerCase().includes(q)
  })

  const columns: Column<Supplier>[] = [
    { key: 'id', header: 'Supplier ID', render: (s) => <span className="font-semibold">{s.id}</span> },
    { key: 'name', header: 'Name', render: (s) => (
      <div className="flex items-center gap-3"><Avatar name={s.name} size="sm" /><div><span className="font-semibold text-charcoal">{s.name}</span><span className="block text-[11px] text-charcoal-muted">{s.contactPerson}</span></div></div>
    ), sortValue: (s) => s.name },
    { key: 'contact', header: 'Contact', render: (s) => <div className="text-xs">{s.phone}<span className="block text-charcoal-muted">{s.email}</span></div> },
    { key: 'gstin', header: 'GSTIN', render: (s) => <span className="text-xs font-mono">{s.gstin}</span> },
    { key: 'outstanding', header: 'Outstanding', render: (s) => s.outstanding > 0 ? <span className="text-red-600 font-semibold">{formatINR(s.outstanding)}</span> : <span className="text-charcoal-muted">—</span>, sortValue: (s) => s.outstanding, align: 'right' },
    { key: 'total', header: 'Total Purchases', render: (s) => <span className="font-semibold">{formatINR(s.totalPurchases, { compact: true })}</span>, sortValue: (s) => s.totalPurchases, align: 'right' },
    { key: 'status', header: 'Status', render: (s) => <StatusBadge label={s.status} /> },
  ]

  const supplierPurchases = selected ? purchases.filter((p) => p.supplierId === selected.id) : []
  const supplierReturns = selected ? purchaseReturns.filter((r) => r.supplierName === selected.name) : []

  const save = () => {
    if (!name.trim()) return
    addSupplier({
      id: genId('SUP'), name: name.trim(), contactPerson: contact, phone, email: '', gstin,
      address: '', bankName: '', accountNumber: '', ifsc: '', outstanding: 0, totalPurchases: 0, status: 'Active',
    })
    setNewOpen(false); setName(''); setContact(''); setPhone(''); setGstin('')
  }

  return (
    <div>
      <PageHeader
        title="Suppliers"
        subtitle={`${suppliers.length} suppliers · ${formatINR(suppliers.reduce((s, x) => s + x.outstanding, 0))} total outstanding`}
        actions={<button className="neo-btn-primary" onClick={() => setNewOpen(true)}><Plus size={16} /> Add Supplier</button>}
      />
      <SearchInput value={search} onChange={setSearch} placeholder="Search supplier, GSTIN, contact…" className="max-w-md mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(s) => s.id} onRowClick={setSelected} emptyTitle="No suppliers found" emptyMessage="Add your first supplier to start purchasing." />

      {/* Supplier profile drawer */}
      <Drawer open={selected !== null} onClose={() => setSelected(null)} title={selected?.name ?? ''} width="max-w-2xl">
        {selected && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar name={selected.name} size="lg" />
              <div>
                <p className="font-display text-xl font-semibold text-charcoal">{selected.name}</p>
                <p className="text-sm text-charcoal-muted">{selected.id} · {selected.contactPerson}</p>
                <StatusBadge label={selected.status} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat label="Total Purchases" value={formatINR(selected.totalPurchases, { compact: true })} />
              <Stat label="Outstanding" value={<span className={selected.outstanding > 0 ? 'text-red-600' : ''}>{formatINR(selected.outstanding)}</span>} />
            </div>

            <div className="neo-card-sm p-5 space-y-3 text-sm">
              <p className="font-semibold text-charcoal mb-1">Contact & Tax</p>
              <p className="flex items-center gap-2 text-charcoal-light"><Phone size={14} className="text-gold-500" /> {selected.phone}</p>
              <p className="flex items-center gap-2 text-charcoal-light"><Mail size={14} className="text-gold-500" /> {selected.email || '—'}</p>
              <p className="flex items-center gap-2 text-charcoal-light"><MapPin size={14} className="text-gold-500" /> {selected.address || '—'}</p>
              <p className="flex items-center gap-2 text-charcoal-light font-mono text-xs"><Landmark size={14} className="text-gold-500" /> GSTIN: {selected.gstin || '—'}</p>
            </div>

            <div className="neo-card-sm p-5 text-sm">
              <p className="font-semibold text-charcoal mb-3">Bank Details</p>
              <div className="grid grid-cols-3 gap-3">
                <div><p className="section-label">Bank</p><p className="font-medium mt-0.5">{selected.bankName || '—'}</p></div>
                <div><p className="section-label">Account</p><p className="font-medium mt-0.5">{selected.accountNumber || '—'}</p></div>
                <div><p className="section-label">IFSC</p><p className="font-medium mt-0.5">{selected.ifsc || '—'}</p></div>
              </div>
            </div>

            <div>
              <p className="font-semibold text-charcoal mb-3">Purchase History</p>
              {supplierPurchases.length === 0 ? (
                <p className="text-sm text-charcoal-muted">No purchases recorded yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {supplierPurchases.map((p) => (
                    <div key={p.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{p.invoiceNumber}</p>
                        <p className="text-[11px] text-charcoal-muted">{formatDate(p.date)} · {p.items.map((i) => i.product).join(', ')}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold">{formatINR(p.total)}</p>
                        <StatusBadge label={p.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="font-semibold text-charcoal mb-3">Returns</p>
              {supplierReturns.length === 0 ? (
                <p className="text-sm text-charcoal-muted">No returns for this supplier.</p>
              ) : (
                <div className="space-y-2.5">
                  {supplierReturns.map((r) => (
                    <div key={r.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-charcoal">{r.product}</p>
                        <p className="text-[11px] text-charcoal-muted">{formatDate(r.date)} · {r.reason}</p>
                      </div>
                      <p className="text-sm font-bold text-red-600 shrink-0">{formatINR(r.amount)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* New supplier modal */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Add Supplier">
        <div className="space-y-4">
          <FormField label="Supplier Name" required><input className="neo-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Kalyan Gold House" /></FormField>
          <FormField label="Contact Person"><input className="neo-input" value={contact} onChange={(e) => setContact(e.target.value)} /></FormField>
          <FormField label="Phone"><input className="neo-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 …" /></FormField>
          <FormField label="GSTIN"><input className="neo-input" value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="e.g. 19AABCK4512M1Z6" /></FormField>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setNewOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!name.trim()}>Add Supplier</button>
        </div>
      </Modal>
    </div>
  )
}
