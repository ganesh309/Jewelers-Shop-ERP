import { PageHeader, StatusBadge, ProgressBar, Select } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate } from '../../utils/format'
import type { CustomOrder } from '../../types/services'

const stages: CustomOrder['status'][] = ['Design', 'Approved', 'In Making', 'Quality Check', 'Ready', 'Delivered']

export default function CustomOrders() {
  const { customOrders, updateCustomOrderStatus, toast } = useErp()

  return (
    <div>
      <PageHeader
        title="Custom Orders"
        subtitle="Made-to-order jewellery — design to delivery"
        actions={<button className="neo-btn-primary" onClick={() => toast('Custom order enquiry form shared with customer', 'info')}>+ New Custom Order</button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {customOrders.map((o) => {
          const stageIdx = stages.indexOf(o.status)
          return (
            <div key={o.id} className="neo-card p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-bold text-gold-700">{o.id}</p>
                  <h3 className="font-display text-lg font-semibold text-charcoal mt-0.5">{o.itemType}</h3>
                  <p className="text-xs text-charcoal-muted">{o.customerName} · {o.customerPhone}</p>
                </div>
                <StatusBadge label={o.status} />
              </div>
              <p className="text-sm text-charcoal-light mb-4">{o.description}</p>
              <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                <div className="neo-inset rounded-xl p-2.5">
                  <p className="section-label">Metal</p>
                  <p className="text-xs font-bold mt-0.5">{o.purity} {o.metalType}</p>
                </div>
                <div className="neo-inset rounded-xl p-2.5">
                  <p className="section-label">Est. Weight</p>
                  <p className="text-xs font-bold mt-0.5">{o.estimatedWeight}g</p>
                </div>
                <div className="neo-inset rounded-xl p-2.5">
                  <p className="section-label">Delivery</p>
                  <p className="text-xs font-bold mt-0.5">{formatDate(o.expectedDelivery)}</p>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-charcoal-muted">Progress — stage {stageIdx + 1} of {stages.length}</span>
                  <span className="font-semibold text-gold-700">{Math.round(((stageIdx + 1) / stages.length) * 100)}%</span>
                </div>
                <ProgressBar value={stageIdx + 1} max={stages.length} />
              </div>
              <div className="flex justify-between text-sm mb-4">
                <div>
                  <p className="section-label">Advance Paid</p>
                  <p className="font-bold text-emerald-700">{formatINR(o.advancePaid)}</p>
                </div>
                <div className="text-right">
                  <p className="section-label">Estimated Total</p>
                  <p className="font-bold gold-text">{formatINR(o.estimatedTotal)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Select
                  value={o.status}
                  onChange={(v) => updateCustomOrderStatus(o.id, v as CustomOrder['status'])}
                  options={stages}
                  className="flex-1"
                />
              </div>
              <p className="text-[11px] text-charcoal-muted mt-3">Craftsman: {o.assignedTo} · ordered {formatDate(o.date)}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
