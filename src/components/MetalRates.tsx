import { useState } from 'react'
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis } from 'recharts'
import { useErp } from '../store/ErpContext'
import { formatINR, timeAgo } from '../utils/format'
import { Modal } from './Modal'
import { FormField } from './ui'

export function MetalRatesWidget() {
  const { metalRates, ratesUpdatedAt } = useErp()
  const [updateOpen, setUpdateOpen] = useState(false)
  const gold24 = metalRates.find((r) => r.purity === '24K')!

  return (
    <div className="neo-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-charcoal text-[15px]">Today's Metal Rates</h3>
          <p className="text-xs text-charcoal-muted mt-0.5">Updated {timeAgo(ratesUpdatedAt)}</p>
        </div>
        <button className="neo-btn-ghost !py-2 !px-3 text-xs" onClick={() => setUpdateOpen(true)}>
          <RefreshCw size={13} /> Update
        </button>
      </div>
      <div className="space-y-2.5">
        {metalRates.map((r) => {
          const up = r.rate >= r.previousRate
          const diff = Math.abs(r.rate - r.previousRate)
          return (
            <div key={`${r.metal}-${r.purity}`} className="neo-inset rounded-xl px-4 py-2.5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-charcoal">
                  {r.metal} {r.metal === 'Gold' ? r.purity : ''}
                </p>
                <p className={`text-[11px] font-medium inline-flex items-center gap-1 ${up ? 'text-emerald-600' : 'text-red-600'}`}>
                  {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {up ? '+' : '−'}{formatINR(diff)} today
                </p>
              </div>
              <p className="font-bold gold-text">{formatINR(r.rate)}<span className="text-xs">{r.unit}</span></p>
            </div>
          )
        })}
      </div>
      <div className="mt-4">
        <p className="section-label mb-1">24K Gold — 7 day trend</p>
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={gold24.history} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CDAC55" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#CDAC55" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" hide />
              <Tooltip formatter={(v) => [formatINR(Number(v)) + '/g', '24K']} labelStyle={{ fontSize: 11 }} contentStyle={{ borderRadius: 12, border: '1px solid #E8E2D6', fontSize: 12 }} />
              <Area type="monotone" dataKey="rate" stroke="#B8933D" strokeWidth={2} fill="url(#goldGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <UpdateRatesModal open={updateOpen} onClose={() => setUpdateOpen(false)} />
    </div>
  )
}

export function UpdateRatesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { metalRates, updateMetalRate } = useErp()
  const [values, setValues] = useState<Record<string, string>>({})

  const save = () => {
    metalRates.forEach((r) => {
      const key = `${r.metal}-${r.purity}`
      const v = parseFloat(values[key] ?? '')
      if (!Number.isNaN(v) && v > 0 && v !== r.rate) updateMetalRate(r.purity, r.metal, v)
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Update Metal Rates">
      <p className="text-xs text-charcoal-muted mb-4">Administrator-controlled daily rates. Changes are logged to the audit trail and recalculate live pricing across POS &amp; product forms.</p>
      <div className="space-y-3">
        {metalRates.map((r) => {
          const key = `${r.metal}-${r.purity}`
          return (
            <FormField key={key} label={`${r.metal} ${r.metal === 'Gold' ? r.purity : ''} (current ${formatINR(r.rate)}${r.unit})`}>
              <input
                type="number"
                className="neo-input"
                placeholder={String(r.rate)}
                value={values[key] ?? ''}
                onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
              />
            </FormField>
          )
        })}
      </div>
      <div className="flex justify-end gap-2 mt-6">
        <button className="neo-btn-ghost" onClick={onClose}>Cancel</button>
        <button className="neo-btn-primary" onClick={save}>Save Rates</button>
      </div>
    </Modal>
  )
}
