import { useMemo, useState } from 'react'
import { ScanLine, Trash2, Plus, Minus, UserPlus, FileText, ShoppingCart } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge, Avatar, FormField } from '../../components/ui'
import { Modal } from '../../components/Modal'
import { InvoicePreviewModal } from '../../components/InvoicePreview'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight, genId } from '../../utils/format'
import type { Product } from '../../types/jewellery'
import type { Invoice, InvoiceItem, PaymentMethod } from '../../types/sales'
import type { Customer } from '../../types/customer'

interface CartLine {
  product: Product
  qty: number
  discount: number
}

const paymentMethods: PaymentMethod[] = ['Cash', 'UPI', 'Card', 'Bank Transfer', 'Cheque', 'Mixed', 'Credit']

let invoiceCounter = 1024

export default function Pos() {
  const { products, customers, metalRates, createInvoice, addCustomer, toast } = useErp()
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [customerId, setCustomerId] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('Cash')
  const [paidInput, setPaidInput] = useState('')
  const [newCustOpen, setNewCustOpen] = useState(false)
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return products.filter(
      (p) =>
        p.stockQuantity > 0 &&
        (q === '' || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.barcode.toLowerCase().includes(q)),
    )
  }, [products, search])

  const customer = customers.find((c) => c.id === customerId)

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.product.id === p.id)
      if (existing) {
        if (existing.qty >= p.stockQuantity) {
          toast(`Only ${p.stockQuantity} units of ${p.name} in stock`, 'error')
          return prev
        }
        return prev.map((l) => (l.product.id === p.id ? { ...l, qty: l.qty + 1 } : l))
      }
      return [...prev, { product: p, qty: 1, discount: 0 }]
    })
  }

  const simulateScan = () => {
    const candidates = products.filter((p) => p.stockQuantity > 0)
    const p = candidates[Math.floor(Math.random() * candidates.length)]
    addToCart(p)
    toast(`Scanned ${p.barcode} — ${p.name} added to cart`, 'info')
  }

  const lineGst = (l: CartLine) => Math.round((l.product.sellingPrice * l.qty - l.discount) * 0.03)
  const lineTotal = (l: CartLine) => l.product.sellingPrice * l.qty - l.discount

  const subtotal = cart.reduce((s, l) => s + l.product.sellingPrice * l.qty, 0)
  const discount = cart.reduce((s, l) => s + l.discount, 0)
  const gst = cart.reduce((s, l) => s + lineGst(l), 0)
  // Selling price is GST-inclusive in the catalogue; keep display simple: total = subtotal - discount
  const total = subtotal - discount
  const paid = payment === 'Credit' ? 0 : paidInput === '' ? total : Math.min(total, Number(paidInput) || 0)
  const due = total - paid

  const generateInvoice = () => {
    if (cart.length === 0) { toast('Cart is empty — add a product first', 'error'); return }
    if (!customer) { toast('Please select a customer', 'error'); return }
    invoiceCounter += 1
    const items: InvoiceItem[] = cart.map((l) => ({
      productId: l.product.id,
      name: l.product.name,
      sku: l.product.sku,
      image: l.product.image,
      hsn: l.product.hsn,
      purity: l.product.purity,
      grossWeight: l.product.grossWeight,
      netWeight: l.product.netWeight,
      qty: l.qty,
      rate: metalRates.find((r) => r.purity === l.product.purity)?.rate ?? metalRates[1].rate,
      makingCharge: l.product.makingCharge,
      stoneCharge: l.product.stone ? Math.round(l.product.sellingPrice * 0.1) : 0,
      discount: l.discount,
      gst: lineGst(l),
      total: lineTotal(l),
    }))
    const inv: Invoice = {
      id: genId('INVID'),
      invoiceNumber: `INV-2026-${invoiceCounter}`,
      date: new Date().toISOString(),
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      items,
      subtotal: total - gst,
      discount,
      gstAmount: gst,
      total,
      paid,
      due,
      paymentMethod: payment,
      status: due === 0 ? 'Paid' : paid > 0 ? 'Partial' : 'Unpaid',
      branch: customer.branch,
      employee: 'Amit Kumar',
    }
    createInvoice(inv)
    toast('Invoice generated successfully')
    setPreviewInvoice(inv)
    setPreviewOpen(true)
    setCart([])
    setPaidInput('')
  }

  return (
    <div>
      <PageHeader
        title="POS / Jewellery Billing"
        subtitle="Search products, build the cart and generate a GST invoice"
        actions={
          <button className="neo-btn-ghost" onClick={simulateScan}>
            <ScanLine size={16} className="text-gold-600" /> Simulate Barcode Scan
          </button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: product search */}
        <div className="xl:col-span-4 space-y-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search name, SKU, barcode…" />
          <div className="space-y-3 max-h-[calc(100vh-260px)] overflow-y-auto pr-1">
            {filtered.map((p) => (
              <button key={p.id} onClick={() => addToCart(p)} className="w-full neo-card-sm p-3 flex items-center gap-3 text-left hover:shadow-neo transition-all group">
                <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-charcoal truncate">{p.name}</p>
                  <p className="text-[11px] text-charcoal-muted">{p.sku} · {p.purity} · {formatWeight(p.netWeight)}</p>
                  <p className="text-sm font-bold gold-text mt-0.5">{formatINR(p.sellingPrice)}</p>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-1.5">
                  <StatusBadge label={`${p.stockQuantity} left`} tone={p.stockQuantity <= 3 ? 'warning' : 'success'} />
                  <span className="w-7 h-7 rounded-lg bg-gold-50 text-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform"><Plus size={15} /></span>
                </div>
              </button>
            ))}
            {filtered.length === 0 && <p className="text-sm text-charcoal-muted text-center py-8">No products match "{search}"</p>}
          </div>
        </div>

        {/* Center: cart */}
        <div className="xl:col-span-5">
          <div className="neo-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-charcoal inline-flex items-center gap-2"><ShoppingCart size={17} className="text-gold-600" /> Cart ({cart.length})</h3>
              {cart.length > 0 && <button className="text-xs font-semibold text-red-500 hover:text-red-600" onClick={() => setCart([])}>Clear all</button>}
            </div>
            {cart.length === 0 ? (
              <div className="neo-inset rounded-2xl py-14 text-center">
                <ShoppingCart size={28} className="mx-auto text-gold-300 mb-3" />
                <p className="text-sm font-medium text-charcoal-light">Cart is empty</p>
                <p className="text-xs text-charcoal-muted mt-1">Search or scan a product to begin billing</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((l) => (
                  <div key={l.product.id} className="neo-inset rounded-xl p-3.5">
                    <div className="flex items-start gap-3">
                      <img src={l.product.image} alt={l.product.name} className="w-12 h-12 rounded-lg shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-charcoal truncate">{l.product.name}</p>
                        <p className="text-[11px] text-charcoal-muted">
                          {l.product.purity} · {formatWeight(l.product.netWeight)} · Making {formatINR(l.product.makingCharge)} · GST {formatINR(lineGst(l))}
                        </p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <button className="w-6 h-6 rounded-md bg-ivory-50 shadow-neo-sm flex items-center justify-center text-charcoal-light hover:text-gold-700" onClick={() => setCart((prev) => prev.map((x) => x.product.id === l.product.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}><Minus size={12} /></button>
                            <span className="text-sm font-bold w-6 text-center">{l.qty}</span>
                            <button className="w-6 h-6 rounded-md bg-ivory-50 shadow-neo-sm flex items-center justify-center text-charcoal-light hover:text-gold-700" onClick={() => { if (l.qty < l.product.stockQuantity) setCart((prev) => prev.map((x) => x.product.id === l.product.id ? { ...x, qty: x.qty + 1 } : x)) }}><Plus size={12} /></button>
                          </div>
                          <label className="flex items-center gap-1.5 text-[11px] text-charcoal-muted">
                            Disc ₹
                            <input
                              type="number"
                              className="neo-input !w-20 !py-1 !px-2 text-xs"
                              value={l.discount || ''}
                              placeholder="0"
                              onChange={(e) => setCart((prev) => prev.map((x) => x.product.id === l.product.id ? { ...x, discount: Math.max(0, Number(e.target.value) || 0) } : x))}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-charcoal">{formatINR(lineTotal(l))}</p>
                        <button className="text-red-400 hover:text-red-600 mt-2" onClick={() => setCart((prev) => prev.filter((x) => x.product.id !== l.product.id))}><Trash2 size={15} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: customer + payment */}
        <div className="xl:col-span-3 space-y-4">
          <div className="neo-card p-5">
            <h3 className="font-semibold text-charcoal mb-3">Customer</h3>
            <Select
              value={customerId}
              onChange={setCustomerId}
              options={[{ value: '', label: 'Select customer…' }, ...customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.phone.slice(-5)}` }))]}
            />
            {customer && (
              <div className="neo-inset rounded-xl p-3 mt-3 flex items-center gap-3">
                <Avatar name={customer.name} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-charcoal truncate">{customer.name}</p>
                  <p className="text-[11px] text-charcoal-muted">{customer.loyaltyPoints.toLocaleString('en-IN')} pts · {customer.loyaltyTier} tier</p>
                  {customer.outstanding > 0 && <p className="text-[11px] text-red-500 font-medium">Outstanding {formatINR(customer.outstanding)}</p>}
                </div>
              </div>
            )}
            <button className="neo-btn-ghost w-full mt-3 text-xs" onClick={() => setNewCustOpen(true)}>
              <UserPlus size={14} /> New Customer
            </button>
          </div>

          <div className="neo-card p-5">
            <h3 className="font-semibold text-charcoal mb-3">Payment</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {paymentMethods.map((m) => (
                <button
                  key={m}
                  onClick={() => setPayment(m)}
                  className={`rounded-xl px-2 py-2 text-xs font-semibold transition-all ${payment === m ? 'bg-gold-50 text-gold-700 shadow-neo-inset' : 'bg-ivory-50 text-charcoal-muted shadow-neo-sm hover:text-charcoal'}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-charcoal-light"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
              <div className="flex justify-between text-charcoal-light"><span>Discount</span><span>− {formatINR(discount)}</span></div>
              <div className="flex justify-between text-charcoal-light"><span>GST (3% incl.)</span><span>{formatINR(gst)}</span></div>
              <div className="flex justify-between font-bold text-base border-t-2 border-gold-200 pt-2 text-charcoal"><span>Total</span><span className="gold-text">{formatINR(total)}</span></div>
              {payment !== 'Credit' && (
                <FormField label="Amount Paid">
                  <input type="number" className="neo-input" placeholder={String(total)} value={paidInput} onChange={(e) => setPaidInput(e.target.value)} />
                </FormField>
              )}
              <div className="flex justify-between text-emerald-700 font-medium"><span>Paid</span><span>{formatINR(paid)}</span></div>
              <div className={`flex justify-between font-semibold ${due > 0 ? 'text-red-600' : 'text-charcoal-muted'}`}><span>Due</span><span>{formatINR(due)}</span></div>
            </div>
            <button className="neo-btn-primary w-full mt-5 !py-3.5 text-[15px]" onClick={generateInvoice}>
              <FileText size={17} /> Generate Invoice
            </button>
          </div>
        </div>
      </div>

      <NewCustomerModal open={newCustOpen} onClose={() => setNewCustOpen(false)} onCreated={(c) => setCustomerId(c.id)} addCustomer={addCustomer} />
      <InvoicePreviewModal invoice={previewInvoice} open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </div>
  )
}

export function NewCustomerModal({
  open,
  onClose,
  onCreated,
  addCustomer,
}: {
  open: boolean
  onClose: () => void
  onCreated?: (c: Customer) => void
  addCustomer: (c: Customer) => void
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('Durgapur')

  const save = () => {
    if (!name.trim() || !phone.trim()) return
    const c: Customer = {
      id: genId('CUS'),
      name: name.trim(),
      phone,
      email,
      address: '',
      city,
      segment: 'New',
      totalPurchases: 0,
      totalSpending: 0,
      orders: 0,
      outstanding: 0,
      loyaltyPoints: 0,
      loyaltyTier: 'Silver',
      lastPurchase: '—',
      joinedDate: new Date().toISOString().slice(0, 10),
      birthday: '',
      anniversary: '',
      branch: city,
    }
    addCustomer(c)
    onCreated?.(c)
    setName(''); setPhone(''); setEmail('')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Customer">
      <div className="space-y-4">
        <FormField label="Full Name" required>
          <input className="neo-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" />
        </FormField>
        <FormField label="Phone Number" required>
          <input className="neo-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXX XXXXX" />
        </FormField>
        <FormField label="Email">
          <input className="neo-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" />
        </FormField>
        <Select label="Branch / City" value={city} onChange={setCity} options={['Durgapur', 'Kolkata', 'Asansol']} />
      </div>
      <div className="flex justify-end gap-2 mt-6">
        <button className="neo-btn-ghost" onClick={onClose}>Cancel</button>
        <button className="neo-btn-primary" onClick={save} disabled={!name.trim() || !phone.trim()}>Add Customer</button>
      </div>
    </Modal>
  )
}
