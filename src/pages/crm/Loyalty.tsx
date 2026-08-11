import { Award, Gift, Settings2 } from 'lucide-react'
import { PageHeader, Avatar, StatusBadge, FormField } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR } from '../../utils/format'

const tierRules = [
  { tier: 'Silver', min: 'Up to ₹2,00,000', earn: '1 pt / ₹100', perks: 'Birthday greetings, festive offers' },
  { tier: 'Gold', min: '₹2,00,000 – ₹6,00,000', earn: '1.5 pts / ₹100', perks: 'Priority service, free annual polish' },
  { tier: 'Platinum', min: 'Above ₹6,00,000', earn: '2 pts / ₹100', perks: 'Dedicated advisor, preview events, zero making-charge day' },
]

export default function Loyalty() {
  const { customers, toast } = useErp()
  const totalPoints = customers.reduce((s, c) => s + c.loyaltyPoints, 0)
  const sorted = [...customers].sort((a, b) => b.loyaltyPoints - a.loyaltyPoints)

  return (
    <div>
      <PageHeader title="JSS Gold Rewards" subtitle="Loyalty programme — points, tiers and redemption rules" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Program stats + members */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="neo-card p-5 text-center">
              <Award size={22} className="mx-auto text-gold-500 mb-2" />
              <p className="text-2xl font-bold gold-text">{totalPoints.toLocaleString('en-IN')}</p>
              <p className="text-xs text-charcoal-muted mt-1">Points in circulation</p>
            </div>
            <div className="neo-card p-5 text-center">
              <Gift size={22} className="mx-auto text-gold-500 mb-2" />
              <p className="text-2xl font-bold text-charcoal">{formatINR(totalPoints)}</p>
              <p className="text-xs text-charcoal-muted mt-1">Redeemable value (₹1 / pt)</p>
            </div>
            <div className="neo-card p-5 text-center">
              <Award size={22} className="mx-auto text-gold-500 mb-2" />
              <p className="text-2xl font-bold text-charcoal">{customers.filter((c) => c.loyaltyTier === 'Platinum').length}</p>
              <p className="text-xs text-charcoal-muted mt-1">Platinum members</p>
            </div>
          </div>

          <div className="neo-card p-6">
            <h3 className="font-semibold text-charcoal mb-4">Members by Points</h3>
            <div className="space-y-3">
              {sorted.map((c) => (
                <div key={c.id} className="neo-inset rounded-xl px-4 py-3 flex items-center gap-3 flex-wrap">
                  <Avatar name={c.name} size="sm" />
                  <div className="flex-1 min-w-[140px]">
                    <p className="text-sm font-semibold text-charcoal">{c.name}</p>
                    <p className="text-[11px] text-charcoal-muted">{c.id} · earned on {formatINR(c.totalSpending, { compact: true })} spending</p>
                  </div>
                  <StatusBadge label={c.loyaltyTier} />
                  <div className="text-right w-28">
                    <p className="text-sm font-bold gold-text">{c.loyaltyPoints.toLocaleString('en-IN')} pts</p>
                    <p className="text-[11px] text-charcoal-muted">= {formatINR(c.loyaltyPoints)}</p>
                  </div>
                  <button className="neo-btn-ghost !py-1.5 !px-3 text-xs" onClick={() => toast(`Redemption voucher of ${formatINR(Math.min(500, c.loyaltyPoints))} issued to ${c.name}`)}>Redeem</button>
                </div>
              ))}
            </div>
          </div>

          <div className="neo-card p-6">
            <h3 className="font-semibold text-charcoal mb-4">Membership Tiers</h3>
            <div className="overflow-x-auto">
              <table className="table-premium">
                <thead><tr><th>Tier</th><th>Annual Spend</th><th>Earning Rate</th><th>Benefits</th></tr></thead>
                <tbody>
                  {tierRules.map((t) => (
                    <tr key={t.tier}>
                      <td><StatusBadge label={t.tier} /></td>
                      <td>{t.min}</td>
                      <td className="font-semibold">{t.earn}</td>
                      <td className="text-xs text-charcoal-light whitespace-normal">{t.perks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Admin settings */}
        <div className="neo-card p-6 h-fit sticky top-24">
          <h3 className="font-semibold text-charcoal mb-1 inline-flex items-center gap-2"><Settings2 size={16} className="text-gold-600" /> Programme Settings</h3>
          <p className="text-xs text-charcoal-muted mb-5">Administrator-controlled rules</p>
          <div className="space-y-4">
            <FormField label="Points per ₹100 spent">
              <input type="number" className="neo-input" defaultValue={1} />
            </FormField>
            <FormField label="Redemption value per point (₹)">
              <input type="number" className="neo-input" defaultValue={1} />
            </FormField>
            <FormField label="Minimum points to redeem">
              <input type="number" className="neo-input" defaultValue={500} />
            </FormField>
            <FormField label="Points expiry (months)">
              <input type="number" className="neo-input" defaultValue={24} />
            </FormField>
            <FormField label="Max redemption per invoice (%)">
              <input type="number" className="neo-input" defaultValue={10} />
            </FormField>
          </div>
          <button className="neo-btn-primary w-full mt-5" onClick={() => toast('Loyalty settings saved')}>Save Settings</button>
        </div>
      </div>
    </div>
  )
}
