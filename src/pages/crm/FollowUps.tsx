import { useState } from 'react'
import { Plus, Check } from 'lucide-react'
import { PageHeader, Select, StatusBadge, FormField } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatDate, genId } from '../../utils/format'
import type { FollowUp } from '../../types/customer'

export default function FollowUps() {
  const { followUps, customers, addFollowUp, updateFollowUpStatus } = useErp()
  const [status, setStatus] = useState('All')
  const [open, setOpen] = useState(false)
  const [customerId, setCustomerId] = useState('')
  const [type, setType] = useState<FollowUp['type']>('General')
  const [note, setNote] = useState('')
  const [dueDate, setDueDate] = useState('2026-08-15')

  const filtered = followUps.filter((f) => status === 'All' || f.status === status)

  const save = () => {
    const customer = customers.find((c) => c.id === customerId)
    if (!customer || !note.trim()) return
    addFollowUp({
      id: genId('FUP'), customerId: customer.id, customerName: customer.name, type, note, dueDate, status: 'Pending', assignedTo: 'Sunita Devi',
    })
    setOpen(false); setCustomerId(''); setNote('')
  }

  const columns: Column<FollowUp>[] = [
    { key: 'customer', header: 'Customer', render: (f) => <span className="font-semibold">{f.customerName}</span>, sortValue: (f) => f.customerName },
    { key: 'type', header: 'Type', render: (f) => <StatusBadge label={f.type} tone={f.type === 'Payment Due' ? 'danger' : f.type === 'Birthday' || f.type === 'Anniversary' ? 'gold' : 'info'} /> },
    { key: 'note', header: 'Note', render: (f) => <span className="text-xs text-charcoal-light max-w-[320px] whitespace-normal block">{f.note}</span> },
    { key: 'due', header: 'Due', render: (f) => formatDate(f.dueDate), sortValue: (f) => f.dueDate },
    { key: 'assigned', header: 'Assigned To', render: (f) => f.assignedTo },
    { key: 'status', header: 'Status', render: (f) => <StatusBadge label={f.status} /> },
    { key: 'action', header: '', render: (f) => f.status !== 'Done' ? (
      <button className="neo-btn-ghost !py-1.5 !px-3 text-xs" onClick={() => updateFollowUpStatus(f.id, 'Done')}><Check size={13} /> Done</button>
    ) : null },
  ]

  return (
    <div>
      <PageHeader
        title="Follow-ups"
        subtitle={`${followUps.filter((f) => f.status === 'Pending').length} pending · ${followUps.filter((f) => f.status === 'Overdue').length} overdue`}
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Follow-up</button>}
      />
      <Select value={status} onChange={setStatus} options={['All', 'Pending', 'Overdue', 'Done']} className="w-40 mb-5" />
      <DataTable columns={columns} rows={filtered} rowKey={(f) => f.id} emptyTitle="No follow-ups" emptyMessage="Create a follow-up to keep track of customer touchpoints." />

      <Modal open={open} onClose={() => setOpen(false)} title="New Follow-up">
        <div className="space-y-4">
          <Select label="Customer" value={customerId} onChange={setCustomerId} options={[{ value: '', label: 'Select customer…' }, ...customers.map((c) => ({ value: c.id, label: c.name }))]} />
          <Select label="Type" value={type} onChange={(v) => setType(v as FollowUp['type'])} options={['General', 'Birthday', 'Anniversary', 'Payment Due', 'Repair Ready', 'Custom Order']} />
          <FormField label="Note" required>
            <textarea className="neo-input min-h-[80px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What needs to be done…" />
          </FormField>
          <FormField label="Due Date">
            <input type="date" className="neo-input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </FormField>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!customerId || !note.trim()}>Create Follow-up</button>
        </div>
      </Modal>
    </div>
  )
}
