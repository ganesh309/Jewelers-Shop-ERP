import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FileSpreadsheet, FileText, Printer, Filter } from 'lucide-react'
import { PageHeader, Select, StatusBadge, Tabs } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR, formatDate, formatWeight } from '../../utils/format'
import { purityWiseStock } from '../../data/analytics'

type ReportRow = Record<string, string | number>

interface ReportDef {
  name: string
  description: string
  build: (erp: ReturnType<typeof useErp>) => { headers: string[]; rows: ReportRow[] }
}

const reportsByCategory: Record<string, { title: string; reports: ReportDef[] }> = {
  sales: {
    title: 'Sales Reports',
    reports: [
      {
        name: 'Sales Report',
        description: 'All invoices with totals, GST and payment status',
        build: (erp) => ({
          headers: ['Invoice', 'Date', 'Customer', 'Total', 'GST', 'Status'],
          rows: erp.invoices.map((i) => ({ Invoice: i.invoiceNumber, Date: formatDate(i.date), Customer: i.customerName, Total: formatINR(i.total), GST: formatINR(i.gstAmount), Status: i.status })),
        }),
      },
      {
        name: 'Product Sales',
        description: 'Units and revenue by product',
        build: (erp) => ({
          headers: ['Product', 'SKU', 'Sold', 'Revenue', 'Profit'],
          rows: [...erp.products].sort((a, b) => b.revenue - a.revenue).map((p) => ({ Product: p.name, SKU: p.sku, Sold: p.soldCount, Revenue: formatINR(p.revenue), Profit: formatINR(p.profit) })),
        }),
      },
      {
        name: 'Category Sales',
        description: 'Revenue contribution by category',
        build: (erp) => {
          const cats = ['Gold Jewellery', 'Diamond Jewellery', 'Silver Jewellery']
          return {
            headers: ['Category', 'Products', 'Units Sold', 'Revenue'],
            rows: cats.map((c) => {
              const ps = erp.products.filter((p) => p.category === c)
              return { Category: c, Products: ps.length, 'Units Sold': ps.reduce((s, p) => s + p.soldCount, 0), Revenue: formatINR(ps.reduce((s, p) => s + p.revenue, 0)) }
            }),
          }
        },
      },
      {
        name: 'Employee Sales',
        description: 'Billing performance per employee',
        build: (erp) => ({
          headers: ['Employee', 'Branch', 'Sales (Aug)', 'Invoices', 'Target', 'Achievement'],
          rows: erp.employees.filter((e) => e.target > 0).map((e) => ({ Employee: e.name, Branch: e.branch, 'Sales (Aug)': formatINR(e.salesThisMonth), Invoices: e.invoicesThisMonth, Target: formatINR(e.target), Achievement: `${Math.round((e.salesThisMonth / e.target) * 100)}%` })),
        }),
      },
      {
        name: 'Customer Sales',
        description: 'Purchase totals by customer',
        build: (erp) => ({
          headers: ['Customer', 'Orders', 'Total Purchases', 'Outstanding'],
          rows: [...erp.customers].sort((a, b) => b.totalSpending - a.totalSpending).map((c) => ({ Customer: c.name, Orders: c.orders, 'Total Purchases': formatINR(c.totalSpending), Outstanding: formatINR(c.outstanding) })),
        }),
      },
    ],
  },
  inventory: {
    title: 'Inventory Reports',
    reports: [
      {
        name: 'Current Stock',
        description: 'Live stock with weights and value',
        build: (erp) => ({
          headers: ['Product', 'SKU', 'Purity', 'Qty', 'Net Wt', 'Value', 'Status'],
          rows: erp.products.map((p) => ({ Product: p.name, SKU: p.sku, Purity: p.purity, Qty: p.stockQuantity, 'Net Wt': formatWeight(p.netWeight * p.stockQuantity), Value: formatINR(p.sellingPrice * p.stockQuantity), Status: p.status })),
        }),
      },
      {
        name: 'Stock Ledger',
        description: 'Every stock movement with references',
        build: (erp) => ({
          headers: ['Date', 'Product', 'Type', 'In', 'Out', 'Current', 'Reference'],
          rows: erp.stockLedger.map((l) => ({ Date: formatDate(l.date), Product: l.productName, Type: l.type, In: l.stockIn || '—', Out: l.stockOut || '—', Current: l.current, Reference: l.reference })),
        }),
      },
      {
        name: 'Stock Valuation',
        description: 'Cost vs selling valuation',
        build: (erp) => ({
          headers: ['Product', 'Qty', 'Cost Value', 'Selling Value', 'Margin'],
          rows: erp.products.filter((p) => p.stockQuantity > 0).map((p) => ({ Product: p.name, Qty: p.stockQuantity, 'Cost Value': formatINR(p.costPrice * p.stockQuantity), 'Selling Value': formatINR(p.sellingPrice * p.stockQuantity), Margin: `${Math.round(((p.sellingPrice - p.costPrice) / p.sellingPrice) * 100)}%` })),
        }),
      },
      {
        name: 'Low Stock',
        description: 'Items needing replenishment',
        build: (erp) => ({
          headers: ['Product', 'SKU', 'Qty', 'Branch', 'Status'],
          rows: erp.products.filter((p) => p.status !== 'In Stock').map((p) => ({ Product: p.name, SKU: p.sku, Qty: p.stockQuantity, Branch: p.branch, Status: p.status })),
        }),
      },
      {
        name: 'Dead Stock',
        description: 'No sales in the last 30 days',
        build: (erp) => ({
          headers: ['Product', 'SKU', 'Qty', 'Last Sold', 'Value Held'],
          rows: erp.products.filter((p) => p.lastSold < '2026-08-01').map((p) => ({ Product: p.name, SKU: p.sku, Qty: p.stockQuantity, 'Last Sold': p.lastSold === '—' ? 'Never' : formatDate(p.lastSold), 'Value Held': formatINR(p.sellingPrice * p.stockQuantity) })),
        }),
      },
    ],
  },
  gst: {
    title: 'GST Reports',
    reports: [
      {
        name: 'GST Summary (Output)',
        description: 'GST collected on sales — GSTR-1 ready',
        build: (erp) => ({
          headers: ['Invoice', 'Date', 'Customer', 'Taxable Value', 'GST 3%', 'Total'],
          rows: erp.invoices.map((i) => ({ Invoice: i.invoiceNumber, Date: formatDate(i.date), Customer: i.customerName, 'Taxable Value': formatINR(i.subtotal), 'GST 3%': formatINR(i.gstAmount), Total: formatINR(i.total) })),
        }),
      },
      {
        name: 'GST on Purchases (Input)',
        description: 'Input tax credit from supplier invoices',
        build: (erp) => ({
          headers: ['Purchase Invoice', 'Date', 'Supplier', 'Taxable Value', 'GST', 'Total'],
          rows: erp.purchases.map((p) => ({ 'Purchase Invoice': p.invoiceNumber, Date: formatDate(p.date), Supplier: p.supplierName, 'Taxable Value': formatINR(p.subtotal - p.discount), GST: formatINR(p.gst), Total: formatINR(p.total) })),
        }),
      },
      {
        name: 'HSN Summary',
        description: 'Sales grouped by HSN code',
        build: (erp) => {
          const byHsn: Record<string, { qty: number; value: number; gst: number }> = {}
          erp.invoices.forEach((i) => i.items.forEach((it) => {
            byHsn[it.hsn] = byHsn[it.hsn] || { qty: 0, value: 0, gst: 0 }
            byHsn[it.hsn].qty += it.qty
            byHsn[it.hsn].value += it.total
            byHsn[it.hsn].gst += it.gst
          }))
          return {
            headers: ['HSN', 'Description', 'Qty', 'Taxable Value', 'GST'],
            rows: Object.entries(byHsn).map(([hsn, v]) => ({ HSN: hsn, Description: hsn === '7118' ? 'Coins' : hsn === '7114' ? 'Articles of goldsmiths' : 'Jewellery & parts', Qty: v.qty, 'Taxable Value': formatINR(v.value - v.gst), GST: formatINR(v.gst) })),
          }
        },
      },
    ],
  },
  customers: {
    title: 'Customer Reports',
    reports: [
      {
        name: 'Customer Purchase History',
        description: 'Full purchase log by customer',
        build: (erp) => ({
          headers: ['Customer', 'Invoice', 'Date', 'Items', 'Amount'],
          rows: erp.invoices.map((i) => ({ Customer: i.customerName, Invoice: i.invoiceNumber, Date: formatDate(i.date), Items: i.items.map((x) => x.name).join(', '), Amount: formatINR(i.total) })),
        }),
      },
      {
        name: 'Top Customers',
        description: 'Ranked by lifetime value',
        build: (erp) => ({
          headers: ['Rank', 'Customer', 'Tier', 'Orders', 'Lifetime Value'],
          rows: [...erp.customers].sort((a, b) => b.totalSpending - a.totalSpending).map((c, i) => ({ Rank: i + 1, Customer: c.name, Tier: c.loyaltyTier, Orders: c.orders, 'Lifetime Value': formatINR(c.totalSpending) })),
        }),
      },
      {
        name: 'New Customers',
        description: 'Joined in the last 60 days',
        build: (erp) => ({
          headers: ['Customer', 'Phone', 'Joined', 'Branch', 'First Purchase'],
          rows: erp.customers.filter((c) => c.joinedDate >= '2026-06-15').map((c) => ({ Customer: c.name, Phone: c.phone, Joined: formatDate(c.joinedDate), Branch: c.branch, 'First Purchase': formatINR(c.totalSpending) })),
        }),
      },
      {
        name: 'Returning Customers',
        description: 'Customers with 2+ orders',
        build: (erp) => ({
          headers: ['Customer', 'Orders', 'Last Purchase', 'Total Spending'],
          rows: erp.customers.filter((c) => c.orders >= 2).map((c) => ({ Customer: c.name, Orders: c.orders, 'Last Purchase': c.lastPurchase === '—' ? '—' : formatDate(c.lastPurchase), 'Total Spending': formatINR(c.totalSpending) })),
        }),
      },
    ],
  },
  financial: {
    title: 'Financial Reports',
    reports: [
      {
        name: 'Profit & Loss',
        description: 'August 2026 month-to-date',
        build: () => ({
          headers: ['Line Item', 'Amount'],
          rows: [
            { 'Line Item': 'Revenue — Jewellery Sales', Amount: formatINR(4656000) },
            { 'Line Item': 'Revenue — Repair & Making Charges', Amount: formatINR(86500) },
            { 'Line Item': 'Cost of Goods Sold', Amount: `(${formatINR(3911000)})` },
            { 'Line Item': 'Gross Profit', Amount: formatINR(831500) },
            { 'Line Item': 'Operating Expenses', Amount: `(${formatINR(859100)})` },
            { 'Line Item': 'Other Income', Amount: formatINR(24000) },
            { 'Line Item': 'Net Profit (MTD)', Amount: formatINR(-3600) },
            { 'Line Item': 'Projected Net Profit (Full Month)', Amount: formatINR(482000) },
          ],
        }),
      },
      {
        name: 'Receivables',
        description: 'Customer dues ageing',
        build: (erp) => ({
          headers: ['Customer', 'Invoice', 'Due Amount'],
          rows: erp.invoices.filter((i) => i.due > 0).map((i) => ({ Customer: i.customerName, Invoice: i.invoiceNumber, 'Due Amount': formatINR(i.due) })),
        }),
      },
      {
        name: 'Payables',
        description: 'Supplier dues',
        build: (erp) => ({
          headers: ['Supplier', 'Invoice', 'Outstanding'],
          rows: erp.purchases.filter((p) => p.outstanding > 0).map((p) => ({ Supplier: p.supplierName, Invoice: p.invoiceNumber, Outstanding: formatINR(p.outstanding) })),
        }),
      },
      {
        name: 'Payment Collection',
        description: 'Collections by method',
        build: (erp) => {
          const byMethod: Record<string, number> = {}
          erp.payments.forEach((p) => { byMethod[p.method] = (byMethod[p.method] || 0) + p.amount })
          return {
            headers: ['Method', 'Collected'],
            rows: Object.entries(byMethod).map(([m, v]) => ({ Method: m, Collected: formatINR(v) })),
          }
        },
      },
      {
        name: 'Jewellery Stock (Purity-wise)',
        description: 'Gold, silver and diamond holdings by purity',
        build: () => ({
          headers: ['Purity', 'Weight', 'Value'],
          rows: purityWiseStock.map((p) => ({ Purity: p.purity, Weight: `${p.grams.toLocaleString('en-IN')}g`, Value: formatINR(p.value) })),
        }),
      },
    ],
  },
}

export default function Reports() {
  const { category = 'sales' } = useParams()
  const erp = useErp()
  const def = reportsByCategory[category] ?? reportsByCategory.sales
  const [activeReport, setActiveReport] = useState(def.reports[0].name)
  const [dateRange, setDateRange] = useState('This Month')

  const current = def.reports.find((r) => r.name === activeReport) ?? def.reports[0]
  const data = useMemo(() => current.build(erp), [current, erp])

  return (
    <div>
      <PageHeader
        title={def.title}
        subtitle="Filter → View → Export Excel/PDF → Print"
        actions={
          <>
            <button className="neo-btn-ghost" onClick={() => erp.toast('Excel export ready — report downloaded')}><FileSpreadsheet size={15} /> Excel</button>
            <button className="neo-btn-ghost" onClick={() => erp.toast('PDF export ready — report downloaded')}><FileText size={15} /> PDF</button>
            <button className="neo-btn-ghost" onClick={() => window.print()}><Printer size={15} /> Print</button>
          </>
        }
      />

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-5">
        <Tabs tabs={def.reports.map((r) => r.name)} active={current.name} onChange={setActiveReport} />
        <div className="flex items-center gap-2 lg:ml-auto">
          <Filter size={15} className="text-charcoal-muted" />
          <Select value={dateRange} onChange={setDateRange} options={['Today', 'This Week', 'This Month', 'This Quarter', 'This Year']} className="w-40" />
        </div>
      </div>

      <div className="neo-card overflow-hidden">
        <div className="px-5 py-4 border-b border-ivory-200 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="font-semibold text-charcoal">{current.name}</h3>
            <p className="text-xs text-charcoal-muted">{current.description} · {dateRange}</p>
          </div>
          <StatusBadge label={`${data.rows.length} rows`} tone="gold" />
        </div>
        <div className="overflow-x-auto">
          <table className="table-premium">
            <thead>
              <tr>{data.headers.map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {data.rows.map((row, i) => (
                <tr key={i}>
                  {data.headers.map((h) => (
                    <td key={h} className={typeof row[h] === 'string' && String(row[h]).startsWith('₹') ? 'font-semibold' : ''}>{row[h]}</td>
                  ))}
                </tr>
              ))}
              {data.rows.length === 0 && (
                <tr><td colSpan={data.headers.length} className="text-center py-10 text-charcoal-muted">No data for this report in the selected period.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
