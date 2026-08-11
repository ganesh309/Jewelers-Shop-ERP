import { useNavigate } from 'react-router-dom'
import { Coins, Gem, Sparkles, ChevronRight } from 'lucide-react'
import { PageHeader } from '../../components/ui'
import { initialCategories } from '../../data/categories'
import { useErp } from '../../store/ErpContext'
import { formatINR } from '../../utils/format'

const icons = { gold: Coins, diamond: Gem, silver: Sparkles }

export default function Categories() {
  const navigate = useNavigate()
  const { products } = useErp()

  return (
    <div>
      <PageHeader title="Category Management" subtitle="Category hierarchy with sales and stock performance" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {initialCategories.map((cat) => {
          const Icon = icons[cat.icon as keyof typeof icons] ?? Gem
          const liveCount = products.filter((p) => p.category === cat.name).length
          return (
            <div key={cat.id} className="neo-card p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center shadow-neo-sm">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-charcoal">{cat.name}</h3>
                  <p className="text-xs text-charcoal-muted">{liveCount} products · {cat.subCategories.length} sub-categories</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="neo-inset rounded-xl p-3 text-center">
                  <p className="section-label">Sales</p>
                  <p className="font-bold text-charcoal text-sm mt-0.5">{formatINR(cat.sales, { compact: true })}</p>
                </div>
                <div className="neo-inset rounded-xl p-3 text-center">
                  <p className="section-label">Stock Value</p>
                  <p className="font-bold text-charcoal text-sm mt-0.5">{formatINR(cat.stockValue, { compact: true })}</p>
                </div>
                <div className="neo-inset rounded-xl p-3 text-center">
                  <p className="section-label">Best Seller</p>
                  <p className="font-semibold text-charcoal text-[11px] mt-1 leading-tight">{cat.bestSeller}</p>
                </div>
              </div>
              <div className="space-y-1.5">
                {cat.subCategories.map((sub) => {
                  const count = products.filter((p) => p.subCategory === sub).length
                  return (
                    <button
                      key={sub}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-charcoal-light hover:bg-gold-50/70 hover:text-gold-700 transition-colors group"
                      onClick={() => navigate('/products')}
                    >
                      <span className="font-medium">{sub}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-muted">
                        {count} items <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
