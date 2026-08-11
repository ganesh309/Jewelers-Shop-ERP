import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PackageMinus } from 'lucide-react'
import { PageHeader, FormField, FormSection, Select } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import type { StockOutReason } from '../../types/inventory'

const reasons: StockOutReason[] = ['Sale', 'Return to supplier', 'Manufacturing issue', 'Damage', 'Loss', 'Branch transfer', 'Internal adjustment']

export default function StockOut() {
  const navigate = useNavigate()
  const { products, stockOut, toast } = useErp()
  const [productId, setProductId] = useState('')
  const [qty, setQty] = useState('1')
  const [reason, setReason] = useState<StockOutReason>('Sale')
  const [reference, setReference] = useState('')
  const [note, setNote] = useState('')

  const product = products.find((p) => p.id === productId)

  const save = () => {
    if (!product) return
    const n = Number(qty) || 0
    if (n <= 0) return
    if (n > product.stockQuantity) {
      toast(`Cannot issue ${n} units — only ${product.stockQuantity} in stock`, 'error')
      return
    }
    stockOut(product.id, n, reason, reference || note || 'Manual stock out')
    navigate('/stock')
  }

  return (
    <div>
      <PageHeader title="Stock Out" subtitle="Issue stock out of inventory with a documented reason" />
      <div className="max-w-2xl">
        <FormSection title="Issue Stock">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select label="Product" value={productId} onChange={setProductId} options={[{ value: '', label: 'Select product…' }, ...products.filter((p) => p.stockQuantity > 0).map((p) => ({ value: p.id, label: `${p.name} (${p.sku}) — ${p.stockQuantity} in stock` }))]} className="md:col-span-2" />
            <FormField label="Quantity" required>
              <input type="number" className="neo-input" value={qty} onChange={(e) => setQty(e.target.value)} max={product?.stockQuantity} />
            </FormField>
            <Select label="Reason" value={reason} onChange={(v) => setReason(v as StockOutReason)} options={reasons} />
            <FormField label="Reference" className="md:col-span-2">
              <input className="neo-input" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="e.g. invoice no., transfer id, adjustment note" />
            </FormField>
            <FormField label="Notes" className="md:col-span-2">
              <textarea className="neo-input min-h-[70px]" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Additional details…" />
            </FormField>
          </div>
          {product && (
            <div className="neo-inset rounded-xl p-4 mt-4 text-sm flex flex-wrap gap-x-8 gap-y-2">
              <span className="text-charcoal-light">Current: <b className="text-charcoal">{product.stockQuantity}</b></span>
              <span className="text-charcoal-light">Issuing: <b className="text-red-600">−{qty || 0}</b></span>
              <span className="text-charcoal-light">After: <b className="gold-text">{Math.max(0, product.stockQuantity - (Number(qty) || 0))}</b></span>
            </div>
          )}
          <button className="neo-btn-primary mt-5" onClick={save} disabled={!product}>
            <PackageMinus size={16} /> Issue Stock
          </button>
        </FormSection>
      </div>
    </div>
  )
}
