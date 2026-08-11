# JSS Jewelers ERP — Frontend Demo

A frontend-only, client-facing demo ERP for a jewellery retail business. Premium neomorphic design, realistic Indian jewellery-business mock data, and fully interactive local-state workflows — no backend required.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (tsc + vite)
```

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Recharts · React Router (hash routing) · Lucide icons

## Modules

- **Dashboard** — 14 KPIs, 9 interactive charts, quick actions, metal-rate widget with update modal
- **Sales** — POS billing (search / simulated barcode scan / cart / multi-payment), invoices with GST invoice preview (print / mock PDF / share), sales returns, payments
- **Inventory** — product catalogue (grid/table, 6 filters), product detail (specs, live pricing, movement, transactions), multi-section product creation form with live price breakdown, stock overview + ledger, stock in/out, branch transfers, barcode/QR labels, category hierarchy
- **Purchase** — suppliers with profile drawer, purchase orders, purchase entries, purchase returns
- **CRM** — customer list with segment filters, Customer 360° (10 tabs incl. item-level jewellery ownership timeline), JSS Gold Rewards loyalty, follow-ups
- **Jewellery Services** — exchange calculator (old-gold value → payable amount), gold buyback workflow with receipt, repair tickets (Kanban + table + status pipeline), custom orders
- **Analytics** — sales, best sellers, product performance, customer, profit
- **Finance** — expenses, receivables, payables, accounts & cash flow
- **Reports** — 22 reports across sales / inventory / GST / customer / financial with mock export
- **Administration** — employees, roles & interactive permission matrix (RBAC), branches, audit logs, settings

## Demo journey (suggested)

Dashboard → open a Gold Ring product → Stock In 10 units → create customer → sell via POS → invoice preview → stock 10 → 9 → Customer 360° shows the purchase → analytics/audit update → exchange or repair follow-on.

All data is sample data generated for demonstration. State lives in a React context (`src/store/ErpContext.tsx`); mock datasets live in `src/data/`.
