import { useState } from 'react'
import { Printer, QrCode, ScanBarcode, Eye } from 'lucide-react'
import { PageHeader, SearchInput, StatusBadge } from '../../components/ui'
import { Modal } from '../../components/Modal'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight } from '../../utils/format'
import { barcodeSvg, qrSvg } from '../../utils/jewelImage'
import type { Product } from '../../types/jewellery'

export default function Barcode() {
  const { products, toast } = useErp()
  const [search, setSearch] = useState('')
  const [preview, setPreview] = useState<Product | null>(null)

  const filtered = products.filter((p) => {
    const q = search.toLowerCase()
    return q === '' || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.barcode.toLowerCase().includes(q)
  })

  return (
    <div>
      <PageHeader title="Barcode / QR Labels" subtitle="Generate and print jewellery tags with barcode and QR codes" />
      <SearchInput value={search} onChange={setSearch} placeholder="Search product, SKU, barcode…" className="max-w-md mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="neo-card p-5">
            <div className="flex items-start gap-3 mb-4">
              <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-charcoal truncate">{p.name}</p>
                <p className="text-[11px] text-charcoal-muted">{p.sku} · {p.purity} · {formatWeight(p.netWeight)}</p>
                <p className="text-sm font-bold gold-text mt-0.5">{formatINR(p.sellingPrice)}</p>
              </div>
              <StatusBadge label={`${p.stockQuantity} pcs`} tone={p.stockQuantity > 3 ? 'success' : p.stockQuantity > 0 ? 'warning' : 'danger'} />
            </div>
            <div className="neo-inset rounded-xl p-3 flex items-center gap-3">
              <img src={barcodeSvg(p.barcode)} alt="barcode" className="h-12 flex-1 object-contain bg-white rounded-lg p-1" />
              <img src={qrSvg(p.barcode)} alt="QR" className="w-14 h-14 rounded-lg" />
            </div>
            <div className="flex gap-2 mt-4">
              <button className="neo-btn-ghost flex-1 !py-2 text-xs" onClick={() => toast(`Barcode regenerated for ${p.sku}`)}><ScanBarcode size={14} /> Barcode</button>
              <button className="neo-btn-ghost flex-1 !py-2 text-xs" onClick={() => toast(`QR code regenerated for ${p.sku}`)}><QrCode size={14} /> QR</button>
              <button className="neo-btn-ghost flex-1 !py-2 text-xs" onClick={() => setPreview(p)}><Eye size={14} /> Label</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={preview !== null} onClose={() => setPreview(null)} title="Label Preview">
        {preview && (
          <div>
            <div className="bg-white rounded-xl border-2 border-dashed border-ivory-400 p-5 max-w-xs mx-auto text-center">
              <p className="font-display font-bold text-gold-700 text-sm tracking-wide">JSS JEWELERS</p>
              <p className="font-semibold text-charcoal text-sm mt-2">{preview.name}</p>
              <p className="text-[11px] text-charcoal-muted">{preview.sku} · {preview.purity}</p>
              <p className="text-[11px] text-charcoal-muted">GW {formatWeight(preview.grossWeight)} · NW {formatWeight(preview.netWeight)}</p>
              <p className="font-bold text-charcoal mt-1">{formatINR(preview.sellingPrice)}</p>
              <img src={barcodeSvg(preview.barcode)} alt="barcode" className="h-12 mx-auto mt-2" />
              <img src={qrSvg(preview.barcode)} alt="QR" className="w-16 h-16 mx-auto mt-2" />
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <button className="neo-btn-ghost" onClick={() => setPreview(null)}>Close</button>
              <button className="neo-btn-primary" onClick={() => { toast('Label sent to printer'); setPreview(null) }}><Printer size={15} /> Print Label</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
