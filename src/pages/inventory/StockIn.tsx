import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PackagePlus } from 'lucide-react'
import { PageHeader, FormField, FormSection, Select } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight } from '../../utils/format'

export default function StockIn() {
  const navigate = useNavigate()
  const { products, suppliers, stockIn } = useErp()
  const [productId, setProductId] = useState('')
  const [qty, setQty] = useState('10')
  const [supplierId, setSupplierId] = useState(suppliers[0]?.id ?? '')
  const [purchasePrice, setPurchasePrice] = useState('')
  const [batch, setBatch] = useState('LOT-2026-081')
  const [reference, setReference] = useState('')
  const [date, setDate] = useState('2026-08-11')

  const product = products.find((p) => p.id === productId)
  const supplier = suppliers.find((s) => s.id === supplierId)

  const save = () => {
    if (!product || !(Number(qty) > 0)) return
    stockIn(product.id, Number(qty), reference || `${supplier?.name ?? 'Supplier'} / ${batch}`)
    navigate('/stock')
  }

  return (
    <div>
      <PageHeader title="Stock In" subtitle="Receive inventory from suppliers or transfers into stock" />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <FormSection title="Receive Stock">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select label="Product" value={productId} onChange={setProductId} options={[{ value: '', label: 'Select product…' }, ...products.map((p) => ({ value: p.id, label: `${p.name} (${p.sku}) — ${p.stockQuantity} in stock` }))]} className="md:col-span-2" />
              <FormField label="Quantity" required>
                <input type="number" className="neo-input" value={qty} onChange={(e) => setQty(e.target.value)} />
              </FormField>
              <Select label="Supplier" value={supplierId} onChange={setSupplierId} options={suppliers.map((s) => ({ value: s.id, label: s.name }))} />
              <FormField label="Gross Weight (auto)">
                <input className="neo-input" readOnly value={product ? formatWeight(product.grossWeight * (Number(qty) || 0)) : '—'} />
              </FormField>
              <FormField label="Net Weight (auto)">
                <input className="neo-input" readOnly value={product ? formatWeight(product.netWeight * (Number(qty) || 0)) : '—'} />
              </FormField>
              <FormField label="Purity (auto)">
                <input className="neo-input" readOnly value={product?.purity ?? '—'} />
              </FormField>
              <FormField label="Stone Weight (auto)">
                <input className="neo-input" readOnly value={product ? formatWeight(product.stoneWeight * (Number(qty) || 0)) : '—'} />
              </FormField>
              <FormField label="Purchase Price per Unit (₹)">
                <input type="number" className="neo-input" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} placeholder={product ? String(product.costPrice) : '0'} />
              </FormField>
              <FormField label="Date">
                <input type="date" className="neo-input" value={date} onChange={(e) => setDate(e.target.value)} />
              </FormField>
              <FormField label="Batch / Lot Number">
                <input className="neo-input" value={batch} onChange={(e) => setBatch(e.target.value)} />
              </FormField>
              <FormField label="Invoice / Reference">
                <input className="neo-input" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="e.g. KGH/2026/4482" />
              </FormField>
            </div>
          </FormSection>
        </div>
        <div>
          <div className="neo-card p-5 sticky top-24">
            <h3 className="font-semibold text-charcoal mb-4">Summary</h3>
            {product ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="w-14 h-14 rounded-xl" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{product.name}</p>
                    <p className="text-[11px] text-charcoal-muted">{product.sku} · {product.purity}</p>
                  </div>
                </div>
                <div className="neo-inset rounded-xl p-4 text-sm space-y-2">
                  <div className="flex justify-between"><span className="text-charcoal-light">Current stock</span><span className="font-semibold">{product.stockQuantity}</span></div>
                  <div className="flex justify-between"><span className="text-charcoal-light">Receiving</span><span className="font-semibold text-emerald-600">+{qty || 0}</span></div>
                  <div className="flex justify-between border-t border-ivory-300 pt-2"><span className="font-semibold">New stock</span><span className="font-bold gold-text">{product.stockQuantity + (Number(qty) || 0)}</span></div>
                  <div className="flex justify-between text-xs text-charcoal-muted"><span>Est. value added</span><span>{formatINR((Number(purchasePrice) || product.costPrice) * (Number(qty) || 0))}</span></div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-charcoal-muted">Select a product to see the stock summary.</p>
            )}
            <button className="neo-btn-primary w-full mt-5" onClick={save} disabled={!product || !(Number(qty) > 0)}>
              <PackagePlus size={16} /> Receive Stock
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
