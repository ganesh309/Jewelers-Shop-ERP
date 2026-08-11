import { Printer, Download, Share2, Gem } from 'lucide-react'
import type { Invoice } from '../types/sales'
import { formatINR, formatDateTime, formatWeight } from '../utils/format'
import { qrSvg } from '../utils/jewelImage'
import { useErp } from '../store/ErpContext'
import { Modal } from './Modal'

export function InvoicePreviewModal({ invoice, open, onClose }: { invoice: Invoice | null; open: boolean; onClose: () => void }) {
  const { toast } = useErp()
  if (!invoice) return null
  return (
    <Modal open={open} onClose={onClose} title={`Invoice ${invoice.invoiceNumber}`} wide>
      <div className="bg-white rounded-xl border border-ivory-300 p-6 md:p-8 text-charcoal">
        {/* Letterhead */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b-2 border-gold-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center text-white shadow-neo-gold">
              <Gem size={22} />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold gold-text">JSS JEWELERS</h2>
              <p className="text-[11px] text-charcoal-muted leading-snug mt-0.5">
                City Centre, Durgapur, West Bengal 713216<br />
                GSTIN: 19AABCJ8899Q1ZH · Ph: +91 343 254 8800
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[11px] uppercase tracking-widest text-charcoal-muted font-semibold">Tax Invoice</p>
            <p className="font-bold text-charcoal mt-0.5">{invoice.invoiceNumber}</p>
            <p className="text-xs text-charcoal-muted">{formatDateTime(invoice.date)}</p>
            <p className="text-xs text-charcoal-muted">Branch: {invoice.branch} · By: {invoice.employee}</p>
          </div>
        </div>

        {/* Customer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-ivory-200">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-charcoal-muted font-semibold mb-1">Billed To</p>
            <p className="font-semibold">{invoice.customerName}</p>
            <p className="text-xs text-charcoal-muted">{invoice.customerPhone} · {invoice.customerId}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-widest text-charcoal-muted font-semibold mb-1">Payment</p>
            <p className="text-sm">{invoice.paymentMethod} · <span className="font-semibold">{invoice.status}</span></p>
          </div>
        </div>

        {/* Items */}
        <div className="overflow-x-auto py-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-charcoal-muted border-b border-ivory-200">
                <th className="text-left py-2 pr-2">Item</th>
                <th className="text-left py-2 px-2">HSN</th>
                <th className="text-left py-2 px-2">Purity</th>
                <th className="text-right py-2 px-2">Gross Wt</th>
                <th className="text-right py-2 px-2">Net Wt</th>
                <th className="text-right py-2 px-2">Rate/g</th>
                <th className="text-right py-2 px-2">Making</th>
                <th className="text-right py-2 px-2">Stone</th>
                <th className="text-right py-2 px-2">Disc</th>
                <th className="text-right py-2 px-2">GST</th>
                <th className="text-right py-2 pl-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, i) => (
                <tr key={i} className="border-b border-ivory-100">
                  <td className="py-2.5 pr-2">
                    <span className="font-semibold text-charcoal">{item.name}</span>
                    <span className="block text-[10px] text-charcoal-muted">{item.sku} × {item.qty}</span>
                  </td>
                  <td className="px-2">{item.hsn}</td>
                  <td className="px-2">{item.purity}</td>
                  <td className="px-2 text-right">{formatWeight(item.grossWeight)}</td>
                  <td className="px-2 text-right">{formatWeight(item.netWeight)}</td>
                  <td className="px-2 text-right">{formatINR(item.rate)}</td>
                  <td className="px-2 text-right">{formatINR(item.makingCharge)}</td>
                  <td className="px-2 text-right">{formatINR(item.stoneCharge)}</td>
                  <td className="px-2 text-right">{formatINR(item.discount)}</td>
                  <td className="px-2 text-right">{formatINR(item.gst)}</td>
                  <td className="pl-2 text-right font-semibold">{formatINR(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals + QR */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 pt-2">
          <div className="flex items-end gap-4">
            <img src={qrSvg(invoice.invoiceNumber)} alt="Invoice QR" className="w-24 h-24 rounded-lg border border-ivory-200" />
            <div className="text-[10px] text-charcoal-muted leading-relaxed max-w-[220px]">
              <p className="font-semibold text-charcoal-light mb-1">Terms &amp; Conditions</p>
              <p>Hallmarked jewellery as per BIS. Exchange within 7 days with invoice. Making charges non-refundable. Subject to Durgapur jurisdiction.</p>
            </div>
          </div>
          <div className="w-full sm:w-64 text-sm space-y-1.5">
            <div className="flex justify-between text-charcoal-light"><span>Subtotal</span><span>{formatINR(invoice.subtotal)}</span></div>
            <div className="flex justify-between text-charcoal-light"><span>Discount</span><span>− {formatINR(invoice.discount)}</span></div>
            <div className="flex justify-between text-charcoal-light"><span>GST (3%)</span><span>{formatINR(invoice.gstAmount)}</span></div>
            <div className="flex justify-between font-bold text-base border-t-2 border-gold-200 pt-2"><span>Grand Total</span><span className="gold-text">{formatINR(invoice.total)}</span></div>
            <div className="flex justify-between text-emerald-700 font-medium"><span>Paid</span><span>{formatINR(invoice.paid)}</span></div>
            {invoice.due > 0 && <div className="flex justify-between text-red-600 font-semibold"><span>Balance Due</span><span>{formatINR(invoice.due)}</span></div>}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2 mt-5">
        <button className="neo-btn-ghost" onClick={() => { window.print() }}><Printer size={15} /> Print</button>
        <button className="neo-btn-ghost" onClick={() => toast('Invoice PDF downloaded successfully')}><Download size={15} /> Download PDF</button>
        <button className="neo-btn-ghost" onClick={() => toast('Invoice shared via WhatsApp', 'info')}><Share2 size={15} /> Share</button>
        <button className="neo-btn-primary" onClick={onClose}>Close</button>
      </div>
    </Modal>
  )
}
