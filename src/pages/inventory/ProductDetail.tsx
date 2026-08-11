import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, PackagePlus, Printer } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { PageHeader, StatusBadge, Stat, ChartCard, Tabs, useTabState } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight, formatDate } from '../../utils/format'
import { barcodeSvg, qrSvg } from '../../utils/jewelImage'
import { calculateJewelleryPrice } from '../../utils/pricing'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, metalRates, stockLedger, invoices } = useErp()
  const product = products.find((p) => p.id === id)
  const [tab, setTab] = useTabState('Specifications')

  if (!product) {
    return (
      <div className="neo-card p-10 text-center">
        <p className="font-semibold text-charcoal">Product not found</p>
        <Link to="/products" className="text-gold-600 text-sm font-semibold mt-2 inline-block">← Back to catalogue</Link>
      </div>
    )
  }

  const rate = metalRates.find((r) => r.purity === product.purity)?.rate ?? metalRates[1].rate
  const breakdown = calculateJewelleryPrice({
    goldRate: rate,
    netWeight: product.netWeight,
    makingCharge: product.makingCharge,
    stoneCharge: product.stone ? Math.round(product.sellingPrice * 0.1) : 0,
    wastagePercent: product.wastagePercent,
    otherCharges: 0,
    gstPercent: 3,
  })

  const movements = stockLedger.filter((l) => l.productId === product.id)
  const transactions = invoices.filter((i) => i.items.some((it) => it.productId === product.id))

  const salesTrend = [
    { month: 'Mar', sold: Math.max(1, Math.round(product.soldCount * 0.12)) },
    { month: 'Apr', sold: Math.max(1, Math.round(product.soldCount * 0.18)) },
    { month: 'May', sold: Math.max(1, Math.round(product.soldCount * 0.15)) },
    { month: 'Jun', sold: Math.max(1, Math.round(product.soldCount * 0.2)) },
    { month: 'Jul', sold: Math.max(1, Math.round(product.soldCount * 0.22)) },
    { month: 'Aug', sold: Math.max(1, Math.round(product.soldCount * 0.13)) },
  ]

  return (
    <div>
      <PageHeader
        title={product.name}
        subtitle={`${product.sku} · ${product.category} · ${product.collection} Collection`}
        actions={
          <>
            <button className="neo-btn-ghost" onClick={() => navigate('/products')}><ArrowLeft size={15} /> Back</button>
            <button className="neo-btn-ghost" onClick={() => navigate('/stock-in')}><PackagePlus size={15} /> Stock In</button>
            <button className="neo-btn-primary" onClick={() => navigate('/pos')}><ShoppingCart size={15} /> Sell in POS</button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: image + codes */}
        <div className="space-y-5">
          <div className="neo-card p-5">
            <img src={product.image} alt={product.name} className="w-full aspect-square rounded-2xl" />
            <div className="flex items-center justify-between mt-4">
              <StatusBadge label={product.status} />
              <p className="text-2xl font-bold gold-text">{formatINR(product.sellingPrice)}</p>
            </div>
            <p className="text-sm text-charcoal-light mt-3">{product.description}</p>
          </div>
          <div className="neo-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-charcoal text-sm">Barcode / QR</h3>
              <button className="neo-btn-ghost !py-1.5 !px-3 text-xs" onClick={() => window.print()}><Printer size={13} /> Label</button>
            </div>
            <div className="flex items-center gap-4">
              <img src={barcodeSvg(product.barcode)} alt="barcode" className="h-14 rounded-lg bg-white p-1 flex-1 object-contain" />
              <img src={qrSvg(product.barcode)} alt="QR" className="w-16 h-16 rounded-lg" />
            </div>
          </div>
        </div>

        {/* Right: stats + tabs */}
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Stock" value={product.stockQuantity} sub={`at ${product.branch}`} />
            <Stat label="Sold (total)" value={product.soldCount} sub={`last on ${formatDate(product.lastSold)}`} />
            <Stat label="Revenue" value={formatINR(product.revenue, { compact: true })} />
            <Stat label="Profit" value={formatINR(product.profit, { compact: true })} />
          </div>

          <Tabs tabs={['Specifications', 'Pricing Breakdown', 'Sales Performance', 'Stock Movement', 'Transactions']} active={tab} onChange={setTab} />

          {tab === 'Specifications' && (
            <div className="neo-card p-6 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
              {[
                ['Product ID', product.id], ['SKU', product.sku], ['HSN Code', product.hsn],
                ['Jewellery Type', product.jewelleryType], ['Metal', product.metalType], ['Purity', product.purity],
                ['Gross Weight', formatWeight(product.grossWeight)], ['Net Weight', formatWeight(product.netWeight)], ['Stone Weight', formatWeight(product.stoneWeight)],
                ['Diamond Weight', product.diamondWeight > 0 ? `${product.diamondWeight} ct` : '—'],
                ['Making Charge', formatINR(product.makingCharge)], ['Wastage', `${product.wastagePercent}% (${formatWeight(product.wastageWeight)})`],
                ['Cost Price', formatINR(product.costPrice)], ['Selling Price', formatINR(product.sellingPrice)], ['Barcode', product.barcode],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <p className="section-label">{k}</p>
                  <p className="font-semibold text-charcoal mt-0.5">{v}</p>
                </div>
              ))}
              {product.stone && (
                <>
                  <div className="col-span-2 md:col-span-3 border-t border-ivory-200 pt-3 mt-1">
                    <p className="section-label mb-3">Stone Details</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        ['Stone Type', product.stone.stoneType], ['Stones', String(product.stone.numberOfStones)],
                        ['Carat', `${product.stone.carat} ct`], ['Cut', product.stone.cut],
                        ['Colour', product.stone.colour], ['Clarity', product.stone.clarity],
                        ['Certification', product.stone.certificationNumber],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <p className="section-label">{k}</p>
                          <p className="font-semibold text-charcoal mt-0.5">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'Pricing Breakdown' && (
            <div className="neo-card p-6">
              <p className="text-xs text-charcoal-muted mb-4">Live calculation at today's {product.purity} rate of {formatINR(rate)}/g. Updates automatically when metal rates change.</p>
              <div className="neo-inset rounded-2xl p-5 max-w-md text-sm space-y-2">
                <div className="flex justify-between text-charcoal-light"><span>{product.purity} Rate × Net Weight</span><span>{formatINR(rate)} × {product.netWeight.toFixed(2)}g</span></div>
                <div className="border-t border-ivory-300 pt-2 flex justify-between"><span>Metal Value</span><span className="font-semibold">{formatINR(breakdown.goldValue)}</span></div>
                <div className="flex justify-between text-charcoal-light"><span>+ Making Charges</span><span>{formatINR(breakdown.makingCharges)}</span></div>
                <div className="flex justify-between text-charcoal-light"><span>+ Stone Charges</span><span>{formatINR(breakdown.stoneCharges)}</span></div>
                <div className="flex justify-between text-charcoal-light"><span>+ Wastage ({product.wastagePercent}%)</span><span>{formatINR(breakdown.wastage)}</span></div>
                <div className="border-t border-ivory-300 pt-2 flex justify-between"><span>Subtotal</span><span className="font-semibold">{formatINR(breakdown.subtotal)}</span></div>
                <div className="flex justify-between text-charcoal-light"><span>+ GST (3%)</span><span>{formatINR(breakdown.gst)}</span></div>
                <div className="border-t-2 border-gold-200 pt-2 flex justify-between font-bold text-base"><span>Computed Price</span><span className="gold-text">{formatINR(breakdown.finalPrice)}</span></div>
                <div className="flex justify-between text-charcoal-muted text-xs pt-1"><span>Catalogue selling price</span><span>{formatINR(product.sellingPrice)}</span></div>
              </div>
            </div>
          )}

          {tab === 'Sales Performance' && (
            <ChartCard title="Units Sold" subtitle="Last 6 months">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesTrend}>
                    <defs>
                      <linearGradient id="pdGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#B8933D" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#B8933D" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D6" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#8A8377' }} axisLine={false} tickLine={false} width={30} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
                    <Area type="monotone" dataKey="sold" stroke="#B8933D" strokeWidth={2.5} fill="url(#pdGrad)" name="Units" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          )}

          {tab === 'Stock Movement' && (
            <div className="neo-card p-6">
              {movements.length === 0 ? (
                <p className="text-sm text-charcoal-muted text-center py-8">No recorded movements for this item yet. Stock In or sell via POS to create ledger entries.</p>
              ) : (
                <div className="space-y-3">
                  {movements.map((m) => (
                    <div key={m.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{m.type}{m.reason ? ` — ${m.reason}` : ''}</p>
                        <p className="text-[11px] text-charcoal-muted">{formatDate(m.date)} · {m.reference} · by {m.user}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${m.stockIn > 0 ? 'text-emerald-600' : 'text-red-600'}`}>{m.stockIn > 0 ? `+${m.stockIn}` : `−${m.stockOut}`}</p>
                        <p className="text-[11px] text-charcoal-muted">now {m.current} units</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'Transactions' && (
            <div className="neo-card p-6">
              {transactions.length === 0 ? (
                <p className="text-sm text-charcoal-muted text-center py-8">No sales transactions yet for this item.</p>
              ) : (
                <div className="space-y-3">
                  {transactions.map((t) => (
                    <div key={t.id} className="neo-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{t.invoiceNumber}</p>
                        <p className="text-[11px] text-charcoal-muted">{formatDate(t.date)} · {t.customerName} · {t.branch}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-charcoal">{formatINR(t.total)}</p>
                        <StatusBadge label={t.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
