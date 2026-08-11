import { formatINR } from '../utils/format'
import type { PricingBreakdown } from '../utils/pricing'

export function PriceBreakdown({ breakdown, goldRate, netWeight }: { breakdown: PricingBreakdown; goldRate: number; netWeight: number }) {
  const Row = ({ label, value, bold, gold }: { label: string; value: string; bold?: boolean; gold?: boolean }) => (
    <div className={`flex justify-between items-center py-1.5 ${bold ? 'font-bold text-charcoal text-[15px]' : 'text-sm text-charcoal-light'}`}>
      <span>{label}</span>
      <span className={gold ? 'gold-text font-bold' : ''}>{value}</span>
    </div>
  )
  return (
    <div className="neo-inset rounded-2xl p-5">
      <Row label={`Gold Rate × Net Weight`} value={`${formatINR(goldRate)}/g × ${netWeight.toFixed(2)}g`} />
      <div className="border-t border-ivory-300 my-1.5" />
      <Row label="Gold Value" value={formatINR(breakdown.goldValue)} />
      <Row label="+ Making Charges" value={formatINR(breakdown.makingCharges)} />
      <Row label="+ Stone Charges" value={formatINR(breakdown.stoneCharges)} />
      <Row label="+ Wastage" value={formatINR(breakdown.wastage)} />
      <Row label="+ Other Charges" value={formatINR(breakdown.otherCharges)} />
      <div className="border-t border-ivory-300 my-1.5" />
      <Row label="Subtotal" value={formatINR(breakdown.subtotal)} />
      <Row label="+ GST (3%)" value={formatINR(breakdown.gst)} />
      <div className="border-t-2 border-gold-200 my-1.5" />
      <Row label="Final Selling Price" value={formatINR(breakdown.finalPrice)} bold gold />
    </div>
  )
}
