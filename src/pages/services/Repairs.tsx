import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, LayoutGrid, List, ChevronRight, Bell, StickyNote, PackageCheck } from 'lucide-react'
import { PageHeader, StatusBadge, FormField, Select } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal, Drawer } from '../../components/Modal'
import { Timeline } from '../../components/Timeline'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { RepairTicket, RepairStatus } from '../../types/services'

const pipeline: RepairStatus[] = ['Received', 'Inspection', 'In Repair', 'Ready', 'Delivered']

export default function Repairs() {
  const { repairs, customers, addRepair, updateRepairStatus, addRepairNote, toast } = useErp()
  const [params] = useSearchParams()
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  const [newOpen, setNewOpen] = useState(false)
  const [selected, setSelected] = useState<RepairTicket | null>(null)
  const [noteText, setNoteText] = useState('')

  const [customerId, setCustomerId] = useState('')
  const [product, setProduct] = useState('')
  const [problem, setProblem] = useState('')
  const [cost, setCost] = useState('1500')
  const [expected, setExpected] = useState('2026-08-18')
  const [assigned, setAssigned] = useState('Gopal Karmakar')

  useEffect(() => { if (params.get('new')) setNewOpen(true) }, [params])

  const selectedLive = selected ? repairs.find((r) => r.id === selected.id) ?? null : null

  const save = () => {
    const customer = customers.find((c) => c.id === customerId)
    if (!customer || !product.trim() || !problem.trim()) return
    addRepair({
      id: genId('REP'),
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      product,
      sku: '—',
      problem,
      receivedDate: new Date().toISOString().slice(0, 10),
      expectedDelivery: expected,
      assignedTo: assigned,
      estimatedCost: Number(cost) || 0,
      status: 'Received',
      notes: [{ date: new Date().toISOString().slice(0, 10), note: 'Item received and tagged.', by: 'Pooja Singh' }],
      branch: customer.branch,
    })
    setNewOpen(false); setProduct(''); setProblem('')
  }

  const advance = (r: RepairTicket) => {
    const idx = pipeline.indexOf(r.status)
    if (idx < pipeline.length - 1) updateRepairStatus(r.id, pipeline[idx + 1])
  }

  const columns: Column<RepairTicket>[] = [
    { key: 'id', header: 'Repair ID', render: (r) => <span className="font-semibold">{r.id}</span> },
    { key: 'customer', header: 'Customer', render: (r) => <div>{r.customerName}<span className="block text-[11px] text-charcoal-muted">{r.customerPhone}</span></div>, sortValue: (r) => r.customerName },
    { key: 'product', header: 'Product', render: (r) => <div>{r.product}<span className="block text-[11px] text-charcoal-muted">{r.sku}</span></div> },
    { key: 'problem', header: 'Problem', render: (r) => <span className="text-xs text-charcoal-light max-w-[220px] whitespace-normal block">{r.problem}</span> },
    { key: 'received', header: 'Received', render: (r) => formatDate(r.receivedDate), sortValue: (r) => r.receivedDate },
    { key: 'expected', header: 'Expected', render: (r) => formatDate(r.expectedDelivery), sortValue: (r) => r.expectedDelivery },
    { key: 'assigned', header: 'Assigned', render: (r) => r.assignedTo },
    { key: 'cost', header: 'Est. Cost', render: (r) => formatINR(r.estimatedCost), sortValue: (r) => r.estimatedCost, align: 'right' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge label={r.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Repair & Service"
        subtitle="Received → Inspection → In Repair → Ready → Delivered"
        actions={
          <>
            <div className="neo-inset p-1 rounded-xl inline-flex gap-1">
              <button className={`p-2 rounded-lg transition-all ${view === 'kanban' ? 'bg-ivory-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted'}`} onClick={() => setView('kanban')} title="Kanban"><LayoutGrid size={16} /></button>
              <button className={`p-2 rounded-lg transition-all ${view === 'table' ? 'bg-ivory-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted'}`} onClick={() => setView('table')} title="Table"><List size={16} /></button>
            </div>
            <button className="neo-btn-primary" onClick={() => setNewOpen(true)}><Plus size={16} /> New Repair Ticket</button>
          </>
        }
      />

      {view === 'kanban' ? (
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-flow-col auto-cols-[270px] gap-4 min-w-max">
            {pipeline.map((stage) => {
              const items = repairs.filter((r) => r.status === stage)
              return (
                <div key={stage} className="neo-inset rounded-2xl p-3">
                  <div className="flex items-center justify-between px-2 py-1.5 mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-charcoal-light">{stage}</p>
                    <span className="text-[11px] font-bold bg-ivory-50 shadow-neo-sm rounded-full px-2 py-0.5">{items.length}</span>
                  </div>
                  <div className="space-y-2.5 min-h-[60px]">
                    {items.map((r) => (
                      <button key={r.id} onClick={() => setSelected(r)} className="w-full neo-card-sm p-3.5 text-left hover:shadow-neo transition-all">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-gold-700">{r.id}</p>
                          <p className="text-[11px] text-charcoal-muted">{formatDate(r.expectedDelivery)}</p>
                        </div>
                        <p className="text-sm font-semibold text-charcoal mt-1">{r.product}</p>
                        <p className="text-[11px] text-charcoal-muted truncate">{r.problem}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-[11px] text-charcoal-light">{r.customerName}</p>
                          <p className="text-xs font-bold">{formatINR(r.estimatedCost)}</p>
                        </div>
                        {stage !== 'Delivered' && (
                          <div className="mt-2 pt-2 border-t border-ivory-200 flex justify-end">
                            <span
                              role="button"
                              className="text-[11px] font-semibold text-gold-600 hover:text-gold-700 inline-flex items-center gap-0.5"
                              onClick={(e) => { e.stopPropagation(); advance(r) }}
                            >
                              Move to {pipeline[pipeline.indexOf(stage) + 1]} <ChevronRight size={12} />
                            </span>
                          </div>
                        )}
                      </button>
                    ))}
                    {items.length === 0 && <p className="text-[11px] text-charcoal-muted text-center py-4">No tickets</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <DataTable columns={columns} rows={repairs} rowKey={(r) => r.id} onRowClick={setSelected} emptyTitle="No repair tickets found" emptyMessage="Create your first repair ticket to start tracking jewellery services." />
      )}

      {/* Ticket drawer */}
      <Drawer open={selectedLive !== null} onClose={() => setSelected(null)} title={selectedLive ? `${selectedLive.id} — ${selectedLive.product}` : ''} width="max-w-lg">
        {selectedLive && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <StatusBadge label={selectedLive.status} />
              <p className="text-sm font-bold gold-text">{formatINR(selectedLive.estimatedCost)}</p>
            </div>
            <div className="neo-inset rounded-xl p-4 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-charcoal-muted">Customer</span><span className="font-medium">{selectedLive.customerName}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">Phone</span><span>{selectedLive.customerPhone}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">SKU</span><span>{selectedLive.sku}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">Received</span><span>{formatDate(selectedLive.receivedDate)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">Expected</span><span>{formatDate(selectedLive.expectedDelivery)}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">Assigned to</span><span className="font-medium">{selectedLive.assignedTo}</span></div>
              <div className="flex justify-between"><span className="text-charcoal-muted">Branch</span><span>{selectedLive.branch}</span></div>
            </div>
            <div>
              <p className="section-label mb-2">Problem</p>
              <p className="text-sm text-charcoal-light">{selectedLive.problem}</p>
            </div>

            <div>
              <p className="section-label mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {pipeline.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateRepairStatus(selectedLive.id, s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedLive.status === s ? 'bg-gold-50 text-gold-700 shadow-neo-inset' : 'bg-ivory-50 shadow-neo-sm text-charcoal-muted hover:text-charcoal'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="section-label mb-2">Work Notes</p>
              <Timeline items={selectedLive.notes.map((n) => ({ title: n.note, date: `${formatDate(n.date)} · ${n.by}`, tone: 'blue' as const }))} />
              <div className="flex gap-2 mt-4">
                <input className="neo-input flex-1" value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Add a note…" />
                <button className="neo-btn-ghost" onClick={() => { if (noteText.trim()) { addRepairNote(selectedLive.id, noteText.trim()); setNoteText('') } }}><StickyNote size={15} /></button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-ivory-200">
              <button className="neo-btn-ghost flex-1" onClick={() => toast(`SMS sent to ${selectedLive.customerName}`, 'info')}><Bell size={15} /> Notify Customer</button>
              <button className="neo-btn-primary flex-1" onClick={() => { updateRepairStatus(selectedLive.id, 'Delivered'); toast('Marked as delivered') }}><PackageCheck size={15} /> Mark Delivered</button>
            </div>
          </div>
        )}
      </Drawer>

      {/* New ticket modal */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="New Repair Ticket">
        <div className="space-y-4">
          <Select label="Customer" value={customerId} onChange={setCustomerId} options={[{ value: '', label: 'Select customer…' }, ...customers.map((c) => ({ value: c.id, label: c.name }))]} />
          <FormField label="Product" required>
            <input className="neo-input" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. Gold Chain 22K" />
          </FormField>
          <FormField label="Problem Description" required>
            <textarea className="neo-input min-h-[70px]" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="e.g. Broken clasp, polish needed…" />
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Estimated Cost (₹)">
              <input type="number" className="neo-input" value={cost} onChange={(e) => setCost(e.target.value)} />
            </FormField>
            <FormField label="Expected Delivery">
              <input type="date" className="neo-input" value={expected} onChange={(e) => setExpected(e.target.value)} />
            </FormField>
          </div>
          <Select label="Assign To" value={assigned} onChange={setAssigned} options={['Gopal Karmakar', 'Nitai Das']} />
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setNewOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!customerId || !product.trim() || !problem.trim()}>Create Ticket</button>
        </div>
      </Modal>

    </div>
  )
}
