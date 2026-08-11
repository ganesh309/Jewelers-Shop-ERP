import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { PageHeader, FormField, FormSection, Select } from '../../components/ui'
import { PriceBreakdown } from '../../components/PriceBreakdown'
import { useErp } from '../../store/ErpContext'
import { calculateJewelleryPrice } from '../../utils/pricing'
import { jewelImage } from '../../utils/jewelImage'
import { genId } from '../../utils/format'
import type { Product } from '../../types/jewellery'

const kindByType: Record<string, Parameters<typeof jewelImage>[0]> = {
  Ring: 'ring', Chain: 'chain', Necklace: 'necklace', Earrings: 'earrings', Bangle: 'bangle',
  Bracelet: 'bracelet', Pendant: 'pendant', Anklet: 'anklet', Article: 'articles', Coin: 'coin',
}

export default function ProductCreate() {
  const navigate = useNavigate()
  const { metalRates, addProduct } = useErp()

  const [name, setName] = useState('')
  const [sku, setSku] = useState('')
  const [category, setCategory] = useState('Gold Jewellery')
  const [subCategory, setSubCategory] = useState('Gold Rings')
  const [collection, setCollection] = useState('Heritage')
  const [description, setDescription] = useState('')
  const [jewelleryType, setJewelleryType] = useState('Ring')
  const [metalType, setMetalType] = useState('Gold')
  const [purity, setPurity] = useState('22K')
  const [grossWeight, setGrossWeight] = useState('10')
  const [netWeight, setNetWeight] = useState('10')
  const [stoneWeight, setStoneWeight] = useState('0')
  const [diamondWeight, setDiamondWeight] = useState('0')
  const [makingCharge, setMakingCharge] = useState('5000')
  const [wastagePercent, setWastagePercent] = useState('6')
  const [stoneType, setStoneType] = useState('')
  const [numberOfStones, setNumberOfStones] = useState('0')
  const [carat, setCarat] = useState('0')
  const [cut, setCut] = useState('')
  const [colour, setColour] = useState('')
  const [clarity, setClarity] = useState('')
  const [certification, setCertification] = useState('')
  const [stoneCharge, setStoneCharge] = useState('0')
  const [otherCharges, setOtherCharges] = useState('0')
  const [stockQty, setStockQty] = useState('1')

  const rate = metalRates.find((r) => r.purity === purity)?.rate ?? (metalType === 'Silver' ? 82 : 6350)

  const breakdown = useMemo(
    () =>
      calculateJewelleryPrice({
        goldRate: rate,
        netWeight: Number(netWeight) || 0,
        makingCharge: Number(makingCharge) || 0,
        stoneCharge: Number(stoneCharge) || 0,
        wastagePercent: Number(wastagePercent) || 0,
        otherCharges: Number(otherCharges) || 0,
        gstPercent: 3,
      }),
    [rate, netWeight, makingCharge, stoneCharge, wastagePercent, otherCharges],
  )

  const save = () => {
    if (!name.trim() || !sku.trim()) return
    const gw = Number(grossWeight) || 0
    const nw = Number(netWeight) || 0
    const qty = Number(stockQty) || 0
    const metal = metalType === 'Gold' ? 'gold' : metalType === 'Silver' ? 'silver' : 'diamond'
    const p: Product = {
      id: genId('PRD'),
      sku: sku.toUpperCase(),
      name: name.trim(),
      image: jewelImage(kindByType[jewelleryType] ?? 'ring', metal),
      category,
      subCategory,
      collection,
      description: description || `${purity} ${name}`,
      jewelleryType,
      metalType: metalType as Product['metalType'],
      purity,
      grossWeight: gw,
      netWeight: nw,
      stoneWeight: Number(stoneWeight) || 0,
      diamondWeight: Number(diamondWeight) || 0,
      makingCharge: Number(makingCharge) || 0,
      wastagePercent: Number(wastagePercent) || 0,
      wastageWeight: Math.round(nw * (Number(wastagePercent) || 0)) / 100,
      stone: stoneType
        ? { stoneType, numberOfStones: Number(numberOfStones) || 0, carat: Number(carat) || 0, cut, colour, clarity, certificationNumber: certification }
        : undefined,
      hsn: '7113',
      costPrice: Math.round(breakdown.subtotal * 0.86),
      sellingPrice: breakdown.finalPrice,
      barcode: `JSS${Math.floor(1000 + Math.random() * 8999)}${sku.toUpperCase().replace(/[^A-Z0-9]/g, '')}`,
      stockQuantity: qty,
      status: qty === 0 ? 'Out of Stock' : qty <= 3 ? 'Low Stock' : 'In Stock',
      branch: 'Durgapur',
      soldCount: 0,
      revenue: 0,
      profit: 0,
      lastSold: '—',
    }
    addProduct(p)
    navigate('/products')
  }

  return (
    <div>
      <PageHeader
        title="Add Product"
        subtitle="Create a jewellery item with live pricing calculation"
        actions={<button className="neo-btn-ghost" onClick={() => navigate('/products')}><ArrowLeft size={15} /> Back to Catalogue</button>}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <FormSection title="Basic Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Product Name" required>
                <input className="neo-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Classic Gold Ring" />
              </FormField>
              <FormField label="SKU" required hint="Unique stock keeping unit">
                <input className="neo-input" value={sku} onChange={(e) => setSku(e.target.value)} placeholder="e.g. GR-2210" />
              </FormField>
              <Select label="Category" value={category} onChange={setCategory} options={['Gold Jewellery', 'Diamond Jewellery', 'Silver Jewellery']} />
              <Select label="Sub-category" value={subCategory} onChange={setSubCategory} options={['Gold Rings', 'Gold Chains', 'Gold Necklaces', 'Gold Earrings', 'Gold Bangles', 'Gold Bracelets', 'Gold Pendants', 'Gold Coins', 'Diamond Rings', 'Diamond Earrings', 'Diamond Necklaces', 'Diamond Bracelets', 'Diamond Pendants', 'Silver Anklets', 'Silver Rings', 'Silver Chains', 'Silver Articles']} />
              <Select label="Collection" value={collection} onChange={setCollection} options={['Heritage', 'Bridal', 'Everyday Luxe', 'Solitaire Dreams', 'Divine', 'Temple Collection', 'Investment']} />
              <FormField label="Opening Stock Quantity">
                <input type="number" className="neo-input" value={stockQty} onChange={(e) => setStockQty(e.target.value)} />
              </FormField>
              <FormField label="Description" className="md:col-span-2">
                <textarea className="neo-input min-h-[70px]" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description shown on the product page…" />
              </FormField>
            </div>
          </FormSection>

          <FormSection title="Jewellery Information">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Select label="Jewellery Type" value={jewelleryType} onChange={setJewelleryType} options={['Ring', 'Chain', 'Necklace', 'Earrings', 'Bangle', 'Bracelet', 'Pendant', 'Anklet', 'Article', 'Coin']} />
              <Select label="Metal Type" value={metalType} onChange={setMetalType} options={['Gold', 'Silver', 'Diamond']} />
              <Select label="Purity" value={purity} onChange={setPurity} options={['24K', '22K', '18K', '925 Silver']} />
              <FormField label="Gross Weight (g)"><input type="number" className="neo-input" value={grossWeight} onChange={(e) => setGrossWeight(e.target.value)} /></FormField>
              <FormField label="Net Weight (g)"><input type="number" className="neo-input" value={netWeight} onChange={(e) => setNetWeight(e.target.value)} /></FormField>
              <FormField label="Stone Weight (g)"><input type="number" className="neo-input" value={stoneWeight} onChange={(e) => setStoneWeight(e.target.value)} /></FormField>
              <FormField label="Diamond Weight (ct)"><input type="number" className="neo-input" value={diamondWeight} onChange={(e) => setDiamondWeight(e.target.value)} /></FormField>
              <FormField label="Making Charge (₹)"><input type="number" className="neo-input" value={makingCharge} onChange={(e) => setMakingCharge(e.target.value)} /></FormField>
              <FormField label="Wastage %"><input type="number" className="neo-input" value={wastagePercent} onChange={(e) => setWastagePercent(e.target.value)} /></FormField>
            </div>
          </FormSection>

          <FormSection title="Stone Details (optional)">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <FormField label="Stone Type"><input className="neo-input" value={stoneType} onChange={(e) => setStoneType(e.target.value)} placeholder="e.g. Diamond, Ruby" /></FormField>
              <FormField label="Number of Stones"><input type="number" className="neo-input" value={numberOfStones} onChange={(e) => setNumberOfStones(e.target.value)} /></FormField>
              <FormField label="Carat"><input type="number" className="neo-input" value={carat} onChange={(e) => setCarat(e.target.value)} /></FormField>
              <FormField label="Cut"><input className="neo-input" value={cut} onChange={(e) => setCut(e.target.value)} placeholder="e.g. Brilliant Round" /></FormField>
              <FormField label="Colour"><input className="neo-input" value={colour} onChange={(e) => setColour(e.target.value)} placeholder="e.g. F" /></FormField>
              <FormField label="Clarity"><input className="neo-input" value={clarity} onChange={(e) => setClarity(e.target.value)} placeholder="e.g. VS1" /></FormField>
              <FormField label="Certification Number" className="col-span-2"><input className="neo-input" value={certification} onChange={(e) => setCertification(e.target.value)} placeholder="e.g. IGI-78234561" /></FormField>
              <FormField label="Stone Charges (₹)"><input type="number" className="neo-input" value={stoneCharge} onChange={(e) => setStoneCharge(e.target.value)} /></FormField>
            </div>
          </FormSection>
        </div>

        {/* Live pricing */}
        <div className="space-y-5">
          <div className="neo-card p-5 sticky top-24">
            <h3 className="font-display text-lg font-semibold text-charcoal mb-1">Live Pricing</h3>
            <p className="text-xs text-charcoal-muted mb-4">Calculated from today's {purity} rate. Changes as you type.</p>
            <PriceBreakdown breakdown={breakdown} goldRate={rate} netWeight={Number(netWeight) || 0} />
            <FormField label="Other Charges (₹)" className="mt-4">
              <input type="number" className="neo-input" value={otherCharges} onChange={(e) => setOtherCharges(e.target.value)} />
            </FormField>
            <button className="neo-btn-primary w-full mt-5 !py-3" onClick={save} disabled={!name.trim() || !sku.trim()}>
              <Save size={16} /> Save Product
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
