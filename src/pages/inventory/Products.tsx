import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, LayoutGrid, List } from 'lucide-react'
import { PageHeader, SearchInput, Select, StatusBadge } from '../../components/ui'
import { DataTable, type Column } from '../../components/DataTable'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatWeight } from '../../utils/format'
import type { Product } from '../../types/jewellery'

export default function Products() {
  const { products, currentBranch } = useErp()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [metal, setMetal] = useState('All Metals')
  const [purity, setPurity] = useState('All Purity')
  const [stock, setStock] = useState('All Stock')
  const [price, setPrice] = useState('Any Price')
  const [view, setView] = useState<'grid' | 'table'>('grid')

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.toLowerCase()
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q) && !p.barcode.toLowerCase().includes(q)) return false
      if (category !== 'All Categories' && p.category !== category) return false
      if (metal !== 'All Metals' && p.metalType !== metal) return false
      if (purity !== 'All Purity' && p.purity !== purity) return false
      if (stock === 'In Stock' && p.status !== 'In Stock') return false
      if (stock === 'Low Stock' && p.status !== 'Low Stock') return false
      if (stock === 'Out of Stock' && p.status !== 'Out of Stock') return false
      if (price === 'Under ₹50K' && p.sellingPrice >= 50000) return false
      if (price === '₹50K – ₹1.5L' && (p.sellingPrice < 50000 || p.sellingPrice > 150000)) return false
      if (price === 'Above ₹1.5L' && p.sellingPrice <= 150000) return false
      if (currentBranch !== 'All Branches' && p.branch !== currentBranch) return false
      return true
    })
  }, [products, search, category, metal, purity, stock, price, currentBranch])

  const columns: Column<Product>[] = [
    { key: 'product', header: 'Product', render: (p) => (
      <div className="flex items-center gap-3">
        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg" />
        <div><span className="font-semibold text-charcoal">{p.name}</span><span className="block text-[11px] text-charcoal-muted">{p.sku}</span></div>
      </div>
    ), sortValue: (p) => p.name },
    { key: 'category', header: 'Category', render: (p) => <div>{p.category}<span className="block text-[11px] text-charcoal-muted">{p.subCategory}</span></div> },
    { key: 'purity', header: 'Purity', render: (p) => p.purity },
    { key: 'weight', header: 'Net Wt', render: (p) => formatWeight(p.netWeight), sortValue: (p) => p.netWeight, align: 'right' },
    { key: 'price', header: 'Price', render: (p) => <span className="font-semibold">{formatINR(p.sellingPrice)}</span>, sortValue: (p) => p.sellingPrice, align: 'right' },
    { key: 'stock', header: 'Stock', render: (p) => String(p.stockQuantity), sortValue: (p) => p.stockQuantity, align: 'center' },
    { key: 'branch', header: 'Branch', render: (p) => p.branch },
    { key: 'status', header: 'Status', render: (p) => <StatusBadge label={p.status} /> },
  ]

  return (
    <div>
      <PageHeader
        title="Product Catalogue"
        subtitle={`${filtered.length} of ${products.length} jewellery items · stock value ${formatINR(filtered.reduce((s, p) => s + p.sellingPrice * p.stockQuantity, 0), { compact: true })}`}
        actions={
          <>
            <div className="neo-inset p-1 rounded-xl inline-flex gap-1">
              <button className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-ivory-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted'}`} onClick={() => setView('grid')} title="Grid view"><LayoutGrid size={16} /></button>
              <button className={`p-2 rounded-lg transition-all ${view === 'table' ? 'bg-ivory-50 text-gold-700 shadow-neo-sm' : 'text-charcoal-muted'}`} onClick={() => setView('table')} title="Table view"><List size={16} /></button>
            </div>
            <button className="neo-btn-primary" onClick={() => navigate('/products/new')}><Plus size={16} /> Add Product</button>
          </>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
        <SearchInput value={search} onChange={setSearch} placeholder="Name, SKU, barcode…" className="col-span-2 md:col-span-3 xl:col-span-2" />
        <Select value={category} onChange={setCategory} options={['All Categories', 'Gold Jewellery', 'Diamond Jewellery', 'Silver Jewellery']} />
        <Select value={metal} onChange={setMetal} options={['All Metals', 'Gold', 'Silver', 'Diamond']} />
        <Select value={purity} onChange={setPurity} options={['All Purity', '24K', '22K', '18K', '925 Silver']} />
        <Select value={stock} onChange={setStock} options={['All Stock', 'In Stock', 'Low Stock', 'Out of Stock']} />
      </div>
      <div className="mb-6 -mt-3">
        <Select value={price} onChange={setPrice} options={['Any Price', 'Under ₹50K', '₹50K – ₹1.5L', 'Above ₹1.5L']} className="w-44" />
      </div>

      {view === 'grid' ? (
        filtered.length === 0 ? (
          <div className="neo-card p-10 text-center">
            <p className="font-semibold text-charcoal">No products found</p>
            <p className="text-sm text-charcoal-muted mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <button key={p.id} onClick={() => navigate(`/products/${p.id}`)} className="neo-card p-4 text-left hover:-translate-y-1 transition-all duration-200 group">
                <div className="relative">
                  <img src={p.image} alt={p.name} className="w-full aspect-square rounded-xl object-cover" />
                  <span className="absolute top-2 right-2"><StatusBadge label={p.status} /></span>
                </div>
                <div className="mt-3">
                  <p className="font-semibold text-charcoal group-hover:text-gold-700 transition-colors truncate">{p.name}</p>
                  <p className="text-[11px] text-charcoal-muted mt-0.5">{p.sku} · {p.subCategory}</p>
                  <div className="flex items-center gap-2 mt-2 text-[11px] text-charcoal-light">
                    <span className="neo-inset rounded-md px-2 py-0.5 font-medium">{p.purity}</span>
                    <span className="neo-inset rounded-md px-2 py-0.5 font-medium">{formatWeight(p.netWeight)}</span>
                    <span className="neo-inset rounded-md px-2 py-0.5 font-medium">Qty {p.stockQuantity}</span>
                  </div>
                  <p className="text-lg font-bold gold-text mt-2.5">{formatINR(p.sellingPrice)}</p>
                </div>
              </button>
            ))}
          </div>
        )
      ) : (
        <DataTable columns={columns} rows={filtered} rowKey={(p) => p.id} pageSize={10} onRowClick={(p) => navigate(`/products/${p.id}`)} emptyTitle="No products found" emptyMessage="Try adjusting your search or filters." />
      )}
    </div>
  )
}
