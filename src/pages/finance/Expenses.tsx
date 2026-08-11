import { useState } from 'react'
import { Plus, Receipt } from 'lucide-react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import { PageHeader, SearchInput, Select, FormField, ChartCard, KpiCard } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { Expense } from '../../types/admin'

const PIE_COLORS = ['#B8933D', '#7893B8', '#6BA292', '#C98A6B', '#9B7EB8', '#B8B478']

export default function Expenses() {
  const { expenses, addExpense } = useErp()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<Expense['category']>('Other')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('UPI')

  const filtered = expenses.filter((e) => {
    const q = search.toLowerCase()
    return q === '' || e.description.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
  })

  const byCategory = ['Purchase', 'Salary', 'Rent', 'Utilities', 'Marketing', 'Other'].map((c) => ({
    name: c,
    value: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((c) => c.value > 0)

  const total = expenses.reduce((s, e) => s + e.amount, 0)

  const save = () => {
    if (!description.trim() || !(Number(amount) > 0)) return
    addExpense({
      id: genId('EXP'),
      date: new Date().toISOString().slice(0, 10),
      category,
      description,
      amount: Number(amount),
      paymentMethod: method,
      branch: 'Durgapur',
      approvedBy: 'Debasish Ghosh',
    })
    setOpen(false); setDescription(''); setAmount('')
  }

  const columns: Column<Expense>[] = [
    { key: 'date', header: 'Date', render: (e) => formatDate(e.date), sortValue: (e) => e.date },
    { key: 'category', header: 'Category', render: (e) => <span className="font-medium">{e.category}</span>, sortValue: (e) => e.category },
    { key: 'desc', header: 'Description', render: (e) => <span className="text-xs text-charcoal-light max-w-[280px] whitespace-normal block">{e.description}</span> },
    { key: 'amount', header: 'Amount', render: (e) => <span className="font-semibold text-red-600">{formatINR(e.amount)}</span>, sortValue: (e) => e.amount, align: 'right' },
    { key: 'method', header: 'Paid Via', render: (e) => e.paymentMethod },
    { key: 'branch', header: 'Branch', render: (e) => e.branch },
    { key: 'by', header: 'Approved By', render: (e) => e.approvedBy },
  ]

  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle="Operating expenses across branches"
        actions={<button className="neo-btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Record Expense</button>}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
          <KpiCard label="Total Expenses — Aug" value={formatINR(total, { compact: true })} icon={Receipt} accent="red" />
          <KpiCard label="Largest Head" value="Salary" icon={Receipt} sub={formatINR(486000, { compact: true })} accent="neutral" />
          <div className="sm:col-span-2">
            <SearchInput value={search} onChange={setSearch} placeholder="Search expenses…" />
          </div>
        </div>
        <ChartCard title="Expense Split" subtitle="By category">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={40} outerRadius={70} paddingAngle={3}>
                  {byCategory.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => formatINR(v)} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <DataTable columns={columns} rows={filtered} rowKey={(e) => e.id} emptyTitle="No expenses recorded" emptyMessage="Record an expense to track operating costs." />

      <Modal open={open} onClose={() => setOpen(false)} title="Record Expense">
        <div className="space-y-4">
          <Select label="Category" value={category} onChange={(v) => setCategory(v as Expense['category'])} options={['Purchase', 'Salary', 'Rent', 'Utilities', 'Marketing', 'Other']} />
          <FormField label="Description" required>
            <input className="neo-input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Electricity bill — August" />
          </FormField>
          <FormField label="Amount (₹)" required>
            <input type="number" className="neo-input" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </FormField>
          <Select label="Payment Method" value={method} onChange={setMethod} options={['Cash', 'UPI', 'Bank Transfer', 'Cheque']} />
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button className="neo-btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="neo-btn-primary" onClick={save} disabled={!description.trim() || !(Number(amount) > 0)}>Record Expense</button>
        </div>
      </Modal>
    </div>
  )
}
