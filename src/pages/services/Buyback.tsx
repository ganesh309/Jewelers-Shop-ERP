import { useMemo, useState } from 'react'
import { Coins, Receipt } from 'lucide-react'
import { PageHeader, FormField, FormSection, Select, StatusBadge } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, genId } from '../../utils/format'
import type { Buyback as BuybackType } from '../../types/services'

const steps = ['Customer', 'Gold Testing', 'Weight', 'Purity', 'Rate', 'Deduction', 'Final Value', 'Payment']

export default function Buyback() {
  const { customers, metalRates, buybacks, addBuyback } = useErp()
  const [customerId, setCustomerId] = useState('')
  const [item, setItem] = useState('')
  const [grossWeight, setGrossWeight] = useState('10')
  const [netWeight, setNetWeight] = useState('9.6')
  const [purity, setPurity] = useState('22K')
  const [deduction, setDeduction] = useState('6')
  const [payment, setPayment] = useState('Bank Transfer')

  const rate = metalRates.find((r) => r.purity === purity)?.rate ?? (purity === '925 Silver' ? 82 : 6350)
  const customer = customers.find((c) => c.id === customerId)

  const finalValue = useMemo(() => {
    const nw = Number(netWeight) || 0
    const d = Number(deduction) || 0
    return Math.round(nw * rate * (1 - d / 100))
  }, [netWeight, rate, deduction])

  const stepDone = [
    !!customer, !!item.trim(), Number(grossWeight) > 0, !!purity, rate > 0, Number(deduction) >= 0, finalValue > 0, !!payment,
  ]

  const generate = () => {
    if (!customer || !item.trim()) return
    const b: BuybackType = {
      id: genId('BUY'),
      date: new Date().toISOString().slice(0, 10),
      customerId: customer.id,
      customerName: customer.name,
      item,
      grossWeight: Number(grossWeight) || 0,
      netWeight: Number(netWeight) || 0,
      purity,
      goldRate: rate,
      deductionPercent: Number(deduction) || 0,
      finalValue,
      paymentMethod: payment,
      status: 'Completed',
    }
    addBuyback(b)
    setItem('')
  }

  const columns: Column<BuybackType>[] = [
    { key: 'id', header: 'Buyback ID', render: (b) => <span className="font-semibold">{b.id}</span> },
    { key: 'date', header: 'Date', render: (b) => formatDate(b.date), sortValue: (b) => b.date },
    { key: 'customer', header: 'Customer', render: (b) => <span className="font-medium">{b.customerName}</span> },
    { key: 'item', header: 'Item', render: (b) => <div className="text-xs">{b.item}<span className="block text-charcoal-muted">GW {b.grossWeight}g · NW {b.netWeight}g · {b.purity}</span></div> },
    { key: 'rate', header: 'Rate', render: (b) => `${formatINR(b.goldRate)}/g`, align: 'right' },
    { key: 'ded', header: 'Deduction', render: (b) => `${b.deductionPercent}%`, align: 'center' },
    { key: 'value', header: 'Final Value', render: (b) => <span className="font-semibold text-emerald-700">{formatINR(b.finalValue)}</span>, sortValue: (b) => b.finalValue, align: 'right' },
    { key: 'pay', header: 'Payment', render: (b) => b.paymentMethod },
    { key: 'status', header: 'Status', render: (b) => <StatusBadge label={b.status} /> },
  ]

  return (
    <div>
      <PageHeader title="Gold Buyback" subtitle="Customer → Gold Testing → Weight → Purity → Rate → Deduction → Final Value → Payment" />

      {/* Step indicator */}
      <div className="neo-card p-4 mb-6 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${stepDone[i] ? 'bg-gold-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${stepDone[i] ? 'bg-gold-500 text-white' : 'bg-ivory-300 text-charcoal-muted'}`}>{i + 1}</span>
                {s}
              </div>
              {i < steps.length - 1 && <div className={`w-6 h-px ${stepDone[i] ? 'bg-gold-400' : 'bg-ivory-300'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2">
          <FormSection title="Buyback Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="Customer" value={customerId} onChange={setCustomerId} options={[{ value: '', label: 'Select customer…' }, ...customers.map((c) => ({ value: c.id, label: c.name }))]} />
              <FormField label="Item Description" required>
                <input className="neo-input" value={item} onChange={(e) => setItem(e.target.value)} placeholder="e.g. Old 22K Gold Earrings" />
              </FormField>
              <FormField label="Gross Weight (g)">
                <input type="number" className="neo-input" value={grossWeight} onChange={(e) => setGrossWeight(e.target.value)} />
              </FormField>
              <FormField label="Net Weight (g)" hint="After stone/wax removal">
                <input type="number" className="neo-input" value={netWeight} onChange={(e) => setNetWeight(e.target.value)} />
              </FormField>
              <Select label="Purity (tested)" value={purity} onChange={setPurity} options={['24K', '22K', '18K', '925 Silver']} />
              <FormField label="Rate (today)">
                <input className="neo-input" readOnly value={`${formatINR(rate)}/g`} />
              </FormField>
              <FormField label="Testing / Melting Deduction %">
                <input type="number" className="neo-input" value={deduction} onChange={(e) => setDeduction(e.target.value)} />
              </FormField>
              <Select label="Payment Method" value={payment} onChange={setPayment} options={['Cash', 'UPI', 'Bank Transfer', 'Cheque']} />
            </div>
          </FormSection>
        </div>

        <div className="neo-card p-6 h-fit sticky top-24">
          <h3 className="font-display text-lg font-semibold text-charcoal mb-4 inline-flex items-center gap-2">
            <Coins size={18} className="text-gold-600" /> Valuation
          </h3>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-charcoal-light"><span>Net weight</span><span>{netWeight || 0}g</span></div>
            <div className="flex justify-between text-charcoal-light"><span>× {purity} rate</span><span>{formatINR(rate)}/g</span></div>
            <div className="flex justify-between border-t border-ivory-300 pt-2"><span>Gross value</span><span className="font-semibold">{formatINR(Math.round((Number(netWeight) || 0) * rate))}</span></div>
            <div className="flex justify-between text-red-600"><span>− Deduction ({deduction || 0}%)</span><span>{formatINR(Math.round((Number(netWeight) || 0) * rate) - finalValue)}</span></div>
          </div>
          <div className="rounded-xl p-4 text-center bg-gradient-to-br from-gold-50 to-gold-100 shadow-neo mt-4">
            <p className="section-label">Final Buyback Value</p>
            <p className="text-2xl font-bold gold-text mt-1">{formatINR(finalValue)}</p>
            <p className="text-[11px] text-charcoal-muted mt-1">paid via {payment}</p>
          </div>
          <button className="neo-btn-primary w-full mt-5" onClick={generate} disabled={!customer || !item.trim()}>
            <Receipt size={16} /> Generate Buyback Receipt
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-charcoal mb-3">Buyback History</h3>
      <DataTable columns={columns} rows={buybacks} rowKey={(b) => b.id} emptyTitle="No buybacks yet" emptyMessage="Generate a buyback receipt to see the record here." />
    </div>
  )
}
