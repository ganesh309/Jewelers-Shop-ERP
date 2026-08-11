import { useMemo, useState } from 'react'
import { Repeat, ArrowDown } from 'lucide-react'
import { PageHeader, FormField, FormSection, Select, StatusBadge } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { Exchange as ExchangeType } from '../../types/services'

export default function Exchange() {
  const { customers, products, metalRates, exchanges, addExchange } = useErp()
  const [customerId, setCustomerId] = useState('')
  const [oldItem, setOldItem] = useState('')
  const [weight, setWeight] = useState('10')
  const [purity, setPurity] = useState('22K')
  const [deduction, setDeduction] = useState('4')
  const [newProductId, setNewProductId] = useState('')

  const marketRate = metalRates.find((r) => r.purity === purity)?.rate ?? 6350
  const newProduct = products.find((p) => p.id === newProductId)
  const customer = customers.find((c) => c.id === customerId)

  const calc = useMemo(() => {
    const w = Number(weight) || 0
    const d = Number(deduction) || 0
    const meltingValue = Math.round(w * marketRate)
    const exchangeValue = Math.round(meltingValue * (1 - d / 100))
    const newPrice = newProduct?.sellingPrice ?? 0
    return { meltingValue, exchangeValue, newPrice, payable: newPrice - exchangeValue }
  }, [weight, deduction, marketRate, newProduct])

  const complete = () => {
    if (!customer || !oldItem.trim() || !newProduct) return
    const e: ExchangeType = {
      id: genId('EXC'),
      date: new Date().toISOString().slice(0, 10),
      customerId: customer.id,
      customerName: customer.name,
      oldItem,
      oldWeight: Number(weight) || 0,
      oldPurity: purity,
      marketRate,
      deductionPercent: Number(deduction) || 0,
      meltingValue: calc.meltingValue,
      exchangeValue: calc.exchangeValue,
      newItem: `${newProduct.name} — ${newProduct.sku}`,
      newItemPrice: calc.newPrice,
      payableAmount: calc.payable,
      status: 'Completed',
    }
    addExchange(e)
    setOldItem(''); setNewProductId('')
  }

  const columns: Column<ExchangeType>[] = [
    { key: 'id', header: 'Exchange ID', render: (e) => <span className="font-semibold">{e.id}</span> },
    { key: 'date', header: 'Date', render: (e) => formatDate(e.date), sortValue: (e) => e.date },
    { key: 'customer', header: 'Customer', render: (e) => <span className="font-medium">{e.customerName}</span> },
    { key: 'old', header: 'Old Jewellery', render: (e) => <div className="text-xs">{e.oldItem}<span className="block text-charcoal-muted">{e.oldWeight}g · {e.oldPurity} · −{e.deductionPercent}%</span></div> },
    { key: 'exchange', header: 'Exchange Value', render: (e) => <span className="font-semibold text-emerald-700">{formatINR(e.exchangeValue)}</span>, align: 'right' },
    { key: 'new', header: 'New Jewellery', render: (e) => <span className="text-xs">{e.newItem}</span> },
    { key: 'payable', header: 'Paid / Refunded', render: (e) => (
      <span className={`font-semibold ${e.payableAmount >= 0 ? '' : 'text-emerald-700'}`}>{e.payableAmount >= 0 ? formatINR(e.payableAmount) : `refund ${formatINR(-e.payableAmount)}`}</span>
    ), align: 'right' },
    { key: 'status', header: 'Status', render: (e) => <StatusBadge label={e.status} /> },
  ]

  return (
    <div>
      <PageHeader title="Jewellery Exchange" subtitle="Old gold exchange against new jewellery — tested, valued and adjusted" />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2">
          <FormSection title="Exchange Workflow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="1 · Customer" value={customerId} onChange={setCustomerId} options={[{ value: '', label: 'Select customer…' }, ...customers.map((c) => ({ value: c.id, label: c.name }))]} />
              <FormField label="2 · Old Jewellery Item" required>
                <input className="neo-input" value={oldItem} onChange={(e) => setOldItem(e.target.value)} placeholder="e.g. Old 22K Gold Bangle" />
              </FormField>
              <FormField label="3 · Tested Weight (g)" required>
                <input type="number" className="neo-input" value={weight} onChange={(e) => setWeight(e.target.value)} />
              </FormField>
              <Select label="4 · Purity" value={purity} onChange={setPurity} options={['24K', '22K', '18K']} />
              <FormField label="5 · Current Market Rate" hint="Auto from today's rates">
                <input className="neo-input" readOnly value={`${formatINR(marketRate)}/g`} />
              </FormField>
              <FormField label="6 · Deduction %" hint="Melting / impurity deduction">
                <input type="number" className="neo-input" value={deduction} onChange={(e) => setDeduction(e.target.value)} />
              </FormField>
              <Select label="9 · New Jewellery" value={newProductId} onChange={setNewProductId} options={[{ value: '', label: 'Select new item…' }, ...products.filter((p) => p.stockQuantity > 0).map((p) => ({ value: p.id, label: `${p.name} (${p.sku}) — ${formatINR(p.sellingPrice)}` }))]} className="md:col-span-2" />
            </div>
          </FormSection>
        </div>

        {/* Calculation summary */}
        <div className="neo-card p-6 h-fit sticky top-24">
          <h3 className="font-display text-lg font-semibold text-charcoal mb-4 inline-flex items-center gap-2">
            <Repeat size={18} className="text-gold-600" /> Calculation Summary
          </h3>
          <div className="space-y-3 text-sm">
            <div className="neo-inset rounded-xl p-4">
              <p className="section-label">7 · Melting Value</p>
              <p className="text-lg font-bold text-charcoal mt-0.5">{formatINR(calc.meltingValue)}</p>
              <p className="text-[11px] text-charcoal-muted">{weight || 0}g × {formatINR(marketRate)}/g</p>
            </div>
            <div className="neo-inset rounded-xl p-4">
              <p className="section-label">8 · Exchange Value</p>
              <p className="text-lg font-bold text-emerald-700 mt-0.5">{formatINR(calc.exchangeValue)}</p>
              <p className="text-[11px] text-charcoal-muted">after {deduction || 0}% deduction</p>
            </div>
            <div className="text-center text-charcoal-muted"><ArrowDown size={16} className="inline" /></div>
            <div className="neo-inset rounded-xl p-4">
              <p className="section-label">New Jewellery Price</p>
              <p className="text-lg font-bold text-charcoal mt-0.5">{newProduct ? formatINR(calc.newPrice) : '—'}</p>
              <p className="text-[11px] text-charcoal-muted">{newProduct ? newProduct.name : 'select an item'}</p>
            </div>
            <div className={`rounded-xl p-4 text-center shadow-neo ${calc.payable >= 0 ? 'bg-gradient-to-br from-gold-50 to-gold-100' : 'bg-gradient-to-br from-emerald-50 to-emerald-100'}`}>
              <p className="section-label">10 · {calc.payable >= 0 ? 'Customer Pays' : 'Refund to Customer'}</p>
              <p className={`text-2xl font-bold mt-1 ${calc.payable >= 0 ? 'gold-text' : 'text-emerald-700'}`}>
                {newProduct ? formatINR(Math.abs(calc.payable)) : '—'}
              </p>
              <p className="text-[11px] text-charcoal-muted mt-1">New price − exchange value</p>
            </div>
          </div>
          <button className="neo-btn-primary w-full mt-5" onClick={complete} disabled={!customer || !oldItem.trim() || !newProduct}>
            Complete Exchange
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-charcoal mb-3">Exchange History</h3>
      <DataTable columns={columns} rows={exchanges} rowKey={(e) => e.id} emptyTitle="No exchanges yet" emptyMessage="Complete an exchange to see the record here." />
    </div>
  )
}
