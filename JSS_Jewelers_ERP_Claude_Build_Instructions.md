# JSS Jewelers ERP --- Frontend Demo Build Instructions for Claude

## 1. Project Goal

Build a **frontend-only demo ERP application for JSS Jewelers**, a
jewellery retail business.

This is a **client-facing prototype/demo**, not the production ERP. The
purpose is to present a polished, convincing ERP experience to the
client and demonstrate that the proposed system can cover the required
jewellery-business workflows.

### Critical scope rules

-   Frontend only.
-   No real backend.
-   No database.
-   No authentication server.
-   No real payment gateway.
-   No real barcode/QR scanner integration.
-   No real PDF generation requirement.
-   Use realistic **dummy/mock data** throughout.
-   All major interactions should feel functional using local state/mock
    actions.
-   Avoid placeholder screens that simply say "Coming Soon".
-   Every important module should have a believable UI, useful dummy
    records, filters, tables, charts, forms, detail drawers/modals, and
    relevant actions.
-   The demo should feel like a **single integrated ERP**, not a
    collection of unrelated pages.
-   Prioritize visual quality and demo usability over backend
    architecture.

The required business scope is based on the supplied JSS Jewelers ERP
requirements document. fileciteturn0file0L1-L17

------------------------------------------------------------------------

# 2. Recommended Technology Stack

Use a modern React frontend.

### Preferred stack

-   React
-   TypeScript
-   Vite
-   Tailwind CSS
-   Lucide React for icons
-   Recharts for charts
-   React Router for navigation
-   Local mock data / TypeScript objects
-   Local React state for demo interactions

Do not introduce a backend unless explicitly requested later.

If the project already has a stack configured, preserve it where
practical rather than unnecessarily rebuilding the project.

------------------------------------------------------------------------

# 3. Design Direction

## Main visual style: Premium Neomorphism

The entire application should use a **modern premium neomorphic design
language**.

The UI should look appropriate for a luxury jewellery company.

### Visual characteristics

-   Soft raised cards
-   Soft inset inputs
-   Subtle shadows
-   Rounded corners
-   Elegant spacing
-   Premium neutral background
-   Dark charcoal / graphite text
-   Warm gold accent
-   White/ivory surfaces
-   Subtle gradients where appropriate
-   Smooth hover transitions
-   Minimal borders
-   Elegant typography
-   High-quality charts
-   Refined micro-interactions

Do not make the UI look like a generic Bootstrap/admin dashboard.

Do not overuse gold. Gold should be an accent, not the entire interface.

### Suggested palette

-   Background: warm ivory / very light neutral
-   Surface: slightly lighter ivory/white
-   Primary: muted luxury gold
-   Primary dark: deep bronze/gold
-   Text: charcoal
-   Secondary text: muted gray
-   Success: elegant green
-   Warning: amber
-   Danger: muted red
-   Info: muted blue

### Neomorphism guidance

Use combinations similar to:

-   light outer shadow
-   dark subtle outer shadow
-   inset shadow for inputs
-   soft rounded surfaces

Keep shadows subtle and professional.

Avoid excessive "puffy" neumorphism that reduces usability or
accessibility.

------------------------------------------------------------------------

# 4. Application Shell

Create a polished ERP shell consisting of:

### Sidebar

Header:

**JSS JEWELERS ERP**

Navigation:

## Dashboard

-   Dashboard

## Sales

-   POS / Billing
-   Invoices
-   Sales Returns
-   Payments

## Inventory

-   Products
-   Stock
-   Stock In
-   Stock Out
-   Stock Transfer
-   Barcode / QR

## Purchase

-   Suppliers
-   Purchase Orders
-   Purchases
-   Purchase Returns

## CRM

-   Customers
-   Customer 360°
-   Loyalty
-   Follow-ups

## Jewellery Services

-   Exchange
-   Gold Buyback
-   Repair & Service
-   Custom Orders

## Analytics

-   Sales Analytics
-   Best Sellers
-   Product Performance
-   Customer Analytics
-   Profit Analytics

## Finance

-   Expenses
-   Receivables
-   Payables
-   Accounts

## Reports

-   Sales Reports
-   Inventory Reports
-   GST Reports
-   Customer Reports
-   Financial Reports

## Administration

-   Employees
-   Roles & Permissions
-   Branches
-   Audit Logs
-   Settings

This navigation structure comes directly from the supplied requirements.
fileciteturn0file0L579-L642

### Sidebar behavior

-   Collapsible on desktop
-   Drawer on mobile
-   Active route highlighted with gold accent
-   Section labels should be visually separated
-   Tooltips when collapsed
-   Smooth transitions

### Topbar

Include:

-   Search
-   Current branch selector
-   Today's metal rates shortcut
-   Notification bell
-   User profile/avatar
-   Current date
-   Optional command/search shortcut

------------------------------------------------------------------------

# 5. Global Demo Data

Create centralized mock data files instead of hardcoding records inside
individual components.

Suggested structure:

``` text
src/
  data/
    dashboard.ts
    products.ts
    customers.ts
    suppliers.ts
    invoices.ts
    purchases.ts
    inventory.ts
    employees.ts
    repairs.ts
    exchanges.ts
    buybacks.ts
    analytics.ts
    notifications.ts
    branches.ts
    metalRates.ts
  types/
    jewellery.ts
    customer.ts
    inventory.ts
    sales.ts
    purchase.ts
  components/
  pages/
  layouts/
  hooks/
  utils/
```

Use realistic Indian jewellery-business data.

Example customer names:

-   Rahul Sharma
-   Priya Das
-   Ananya Sen
-   Arjun Mehta
-   Sneha Roy

Use INR formatting everywhere:

`₹1,25,000`

Use realistic jewellery terminology:

-   Gold
-   Silver
-   Diamond
-   24K
-   22K
-   18K
-   Gross Weight
-   Net Weight
-   Stone Weight
-   Making Charges
-   Wastage
-   GST
-   HSN
-   SKU
-   Barcode

------------------------------------------------------------------------

# 6. Core Data Model

Even though there is no backend, structure the mock data as if this were
a real ERP.

## Jewellery product

Every jewellery item must support:

``` text
Product ID
SKU
Product Name
Image
Category
Sub-category
Brand / Collection
Description
Jewellery Type
Metal Type
Purity
Gross Weight
Net Weight
Stone Weight
Diamond Weight
Making Charge
Wastage %
Wastage Weight
Stone Type
Number of Stones
Carat
Cut
Colour
Clarity
Certification Number
Cost Price
Selling Price
Barcode
Stock Quantity
Status
```

The requirements specifically emphasize that jewellery must be modeled
beyond a simple product + quantity structure.
fileciteturn0file0L666-L670

------------------------------------------------------------------------

# 7. Dashboard

The dashboard should be the strongest first impression.

## KPI cards

Show:

-   Total Sales --- Today
-   Total Sales --- This Month
-   Total Purchase
-   Gross Profit
-   Outstanding Receivables
-   Outstanding Payables
-   Total Stock Value
-   Gold Stock --- grams
-   Silver Stock --- grams
-   Diamond Stock --- carats
-   Number of Customers
-   Number of Orders
-   Low Stock Items
-   Pending Orders

These KPIs are part of the supplied requirements.
fileciteturn0file0L2-L17

## Charts

Include:

1.  Sales trend
2.  Profit trend
3.  Best-selling products
4.  Best-selling categories
5.  Gold vs Silver sales
6.  Payment method distribution
7.  New vs returning customers
8.  Stock movement
9.  Top customers by purchase value

Use Recharts.

Make charts interactive where useful.

## Quick actions

Large attractive action buttons:

-   Create Invoice
-   New Customer
-   Add Product
-   Stock In
-   Stock Out
-   New Purchase
-   Record Payment
-   Repair / Service Entry

These actions are explicitly required in the source requirements.
fileciteturn0file0L28-L36

------------------------------------------------------------------------

# 8. Metal Rate Widget

Create a premium dashboard widget:

### Today's Metal Rates

Gold:

-   24K --- ₹6,920/g
-   22K --- ₹6,350/g
-   18K --- ₹5,190/g

Silver:

-   ₹82/g

Show:

-   Last updated time
-   Up/down indicator
-   Update button
-   Small rate history chart

Create a modal for updating rates.

The requirements call for administrator-controlled daily gold/silver
rates. fileciteturn0file0L447-L457

------------------------------------------------------------------------

# 9. Product / Jewellery Catalogue

Create a high-quality product management page.

## Product list

Use:

-   Search
-   Category filter
-   Metal filter
-   Purity filter
-   Stock status
-   Price range
-   Grid/table toggle

Product cards should show:

-   Jewellery image
-   Product name
-   SKU
-   Category
-   Purity
-   Weight
-   Price
-   Stock
-   Status

## Product details

Clicking a product should open a detail page/drawer containing:

-   Large image
-   Product information
-   Jewellery specifications
-   Pricing breakdown
-   Stock information
-   Barcode/QR preview
-   Sales performance
-   Stock movement
-   Recent transactions

------------------------------------------------------------------------

# 10. Product Creation Form

Build a complete multi-section form.

Sections:

### Basic Information

-   Product ID
-   SKU
-   Name
-   Image
-   Category
-   Sub-category
-   Collection
-   Description

### Jewellery Information

-   Jewellery Type
-   Metal Type
-   Purity
-   Gross Weight
-   Net Weight
-   Stone Weight
-   Diamond Weight
-   Making Charge
-   Wastage %
-   Wastage Weight

### Stone Details

-   Stone Type
-   Number of Stones
-   Carat
-   Cut
-   Colour
-   Clarity
-   Certification Number

### Pricing

Show a live pricing breakdown:

``` text
Gold Rate
× Net Gold Weight
------------------
Gold Value

+ Making Charges
+ Stone Charges
+ Wastage
+ Other Charges
------------------
Subtotal
+ GST
------------------
Final Selling Price
```

The pricing model is specifically required in the supplied
specification. fileciteturn0file0L85-L101

For the demo, calculate this entirely on the frontend.

------------------------------------------------------------------------

# 11. Inventory / Stock

Create an inventory dashboard.

## Stock overview

Show:

-   Total stock value
-   Gold grams
-   Silver grams
-   Diamond carats
-   Total units
-   Low stock
-   Out of stock
-   Recent movements

## Stock ledger

Columns:

-   Date
-   Product
-   SKU
-   Opening
-   Stock In
-   Stock Out
-   Current
-   Gross Weight
-   Net Weight
-   Value
-   Reference
-   User

The required stock flow is:

`Opening Stock → Stock In → Stock Out → Current Stock`

as specified in the source. fileciteturn0file0L160-L168

## Stock In

Create a form with:

-   Product
-   Quantity
-   Gross Weight
-   Net Weight
-   Purity
-   Stone Weight
-   Supplier
-   Purchase Price
-   Date
-   Batch/Lot
-   Invoice/Reference

## Stock Out

Support reasons:

-   Sale
-   Customer return to supplier
-   Manufacturing issue
-   Damage
-   Loss
-   Branch transfer
-   Internal adjustment

------------------------------------------------------------------------

# 12. Purchase Management

## Supplier list

Show:

-   Supplier ID
-   Name
-   Contact
-   GSTIN
-   Outstanding
-   Total purchases
-   Status

## Supplier profile

Include:

-   Contact
-   GSTIN
-   Address
-   Bank details
-   Purchase history
-   Payments
-   Outstanding
-   Returns

## Purchase entry

Form:

-   Purchase invoice
-   Supplier
-   Products
-   Quantity
-   Weight
-   Purity
-   Rate
-   Making charge
-   Discount
-   GST
-   Total

## Purchase returns

Show purchase invoices and allow:

-   Full return
-   Partial return
-   Return reason
-   Return amount

These requirements are covered in the source specification.
fileciteturn0file0L172-L194

------------------------------------------------------------------------

# 13. POS / Jewellery Billing

This should be one of the most impressive screens.

Create a dedicated POS layout.

### Left side

Product search:

-   Product name
-   SKU
-   Barcode
-   QR code
-   Customer name
-   Phone number

Product cards/grid.

### Center

Cart with:

-   Product image
-   Item
-   Weight
-   Purity
-   Rate
-   Making
-   Discount
-   GST
-   Total

### Right side

Customer:

-   Existing customer selector
-   New customer button

Payment:

-   Cash
-   UPI
-   Card
-   Bank Transfer
-   Cheque
-   Mixed Payment
-   Credit

Show:

-   Subtotal
-   Discount
-   GST
-   Total
-   Paid
-   Due

Add a large:

**Generate Invoice**

button.

The POS requirements include product search, jewellery-specific cart
fields and multiple payment methods. fileciteturn0file0L195-L224

------------------------------------------------------------------------

# 14. Invoice Preview

Create a realistic professional jewellery invoice preview.

Include:

-   JSS Jewelers logo
-   Business information
-   Customer details
-   Invoice number
-   Date
-   Product details
-   HSN
-   Gross weight
-   Net weight
-   Purity
-   Making charges
-   Stone charges
-   Discount
-   GST
-   Final amount
-   Payment details
-   Terms & conditions
-   QR code

Buttons:

-   Print
-   Download PDF (demo action)
-   Share
-   Close

The source specifically requests PDF download + print capability for the
eventual ERP. For this frontend demo, the buttons can trigger realistic
mock actions or a print-friendly preview.
fileciteturn0file0L224-L243

------------------------------------------------------------------------

# 15. CRM / Customers

## Customer list

Columns/cards:

-   Customer
-   Phone
-   Total purchases
-   Total spending
-   Orders
-   Outstanding
-   Loyalty points
-   Last purchase

Filters:

-   New
-   Returning
-   High value
-   Outstanding
-   Birthday
-   Anniversary

## Customer 360°

Create a premium customer profile page.

Header:

``` text
Rahul Sharma
Customer ID: CUS-1024
```

Stats:

-   Total Purchase: ₹4,85,000
-   Orders: 12
-   Last Purchase: 10 Aug 2026
-   Outstanding: ₹25,000
-   Loyalty Points: 2,450

Tabs:

-   Purchase History
-   Invoice History
-   Payment History
-   Returns
-   Repairs
-   Exchange History
-   Wishlist
-   Complaints
-   Communication History

The source explicitly describes this Customer 360° structure.
fileciteturn0file0L244-L282

------------------------------------------------------------------------

# 16. Customer Jewellery History

Show item-level ownership history.

Example:

``` text
Diamond Ring — DR-1092
Weight: 4.82g
Diamond: 0.35ct
Purchase: ₹1,25,000
Date: 12 June 2026
```

Timeline:

Purchase → Exchange → Repair → Return → Upgrade

The demo should visually communicate that the ERP remembers jewellery at
item level. fileciteturn0file0L283-L298

------------------------------------------------------------------------

# 17. Jewellery Exchange

Create an exchange workflow.

Steps:

1.  Select customer
2.  Select old jewellery
3.  Enter/test weight
4.  Select purity
5.  Current market rate
6.  Deduction
7.  Melting value
8.  Exchange value
9.  Select new jewellery
10. Calculate payable amount

Formula:

``` text
New Jewellery Price
-
Old Jewellery Exchange Value
=
Payable Amount
```

Show a large calculation summary card.

The exchange workflow and formula are explicitly specified.
fileciteturn0file0L299-L313

------------------------------------------------------------------------

# 18. Gold Buyback

Create a polished buyback workflow.

Flow:

`Customer → Gold Testing → Weight → Purity → Rate → Deduction → Final Value → Payment`

Fields:

-   Customer
-   Item
-   Gross weight
-   Net weight
-   Purity
-   Gold rate
-   Testing/deduction
-   Final value
-   Payment method

Add:

**Generate Buyback Receipt**

The required workflow is defined in the source.
fileciteturn0file0L314-L328

------------------------------------------------------------------------

# 19. Repair & Service

Create a repair management page.

## Repair ticket

Fields:

-   Repair ID
-   Customer
-   Product
-   SKU
-   Problem
-   Received date
-   Expected delivery
-   Assigned employee
-   Estimated cost
-   Status

Status pipeline:

`Received → Inspection → In Repair → Ready → Delivered`

Use a Kanban-style workflow as well as a table view.

Add:

-   View ticket
-   Update status
-   Add note
-   Notify customer
-   Mark delivered

The required repair states and fields are specified in the source.
fileciteturn0file0L329-L344

------------------------------------------------------------------------

# 20. Analytics

Create a dedicated analytics area.

## Sales Analytics

Charts:

-   Daily sales
-   Weekly sales
-   Monthly sales
-   Yearly sales
-   Category sales
-   Product sales
-   Employee sales
-   Customer sales
-   Payment-wise sales

Filters:

`Today | 7 Days | 30 Days | 3 Months | 1 Year`

## Best Sellers

Use realistic data:

-   Gold Chain --- 48 sold
-   Diamond Ring --- 36 sold
-   Gold Earrings --- 31 sold
-   Gold Bracelet --- 27 sold
-   Diamond Pendant --- 22 sold

Show:

-   Quantity
-   Revenue
-   Profit

These exact demo examples are supplied in the requirements.
fileciteturn0file0L345-L369

------------------------------------------------------------------------

# 21. Product Performance

Create a detailed performance page.

Example:

``` text
Diamond Ring DR-102

Total Sold: 24
Revenue: ₹18,40,000
Profit: ₹3,20,000
Current Stock: 6
Average Selling Price: ₹76,667
Last Sold: 10 Aug 2026
```

Charts:

-   Sales Trend
-   Stock Movement
-   Revenue
-   Profit

The source specifically requires product-level performance.
fileciteturn0file0L370-L384

------------------------------------------------------------------------

# 22. Employee Management

Create:

-   Employee list
-   Employee profile
-   Role
-   Branch
-   Status
-   Sales performance

Roles:

-   Super Admin
-   Owner
-   Manager
-   Sales Executive
-   Accountant
-   Inventory Manager
-   Cashier

Create a visual permission matrix.

Example:

Sales Executive:

Allowed: - Create invoice - View customers - Add customers

Not allowed: - Delete invoice - Change gold rate - Modify stock - View
profit reports

The RBAC requirement is explicitly called out as important for the ERP.
fileciteturn0file0L399-L419

For the frontend demo, permission switches can be interactive mock
toggles.

------------------------------------------------------------------------

# 23. Multi-Branch

Create branch management.

Branches:

-   Durgapur
-   Kolkata
-   Asansol

Each branch card should show:

-   Stock
-   Sales
-   Purchases
-   Employees
-   Customers
-   Cash
-   Reports

Add branch selector to the topbar.

Allow:

`All Branches | Kolkata | Durgapur | Asansol`

The source requires architecture readiness for multiple branches.
fileciteturn0file0L420-L435

------------------------------------------------------------------------

# 24. Barcode / QR

Create a visually impressive Barcode / QR module.

Product details:

-   SKU
-   Barcode
-   QR
-   Product image
-   Weight
-   Purity
-   Price
-   Stock

Actions:

-   Generate barcode
-   Generate QR
-   Print label
-   Preview label

For the demo, generate visual/mock codes rather than implementing
hardware scanning.

In POS, provide a simulated scan action that adds a product to the cart.

The source requires unique SKU + Barcode/QR and POS scanning behavior.
fileciteturn0file0L436-L446

------------------------------------------------------------------------

# 25. Finance

Create finance pages for:

## Income

-   Jewellery sales
-   Repair charges
-   Making charges
-   Other income

## Expenses

-   Purchase
-   Salary
-   Rent
-   Utilities
-   Marketing
-   Other expenses

## Reports

-   Profit & Loss
-   Sales summary
-   Purchase summary
-   Receivables
-   Payables
-   Cash flow
-   GST summary

These finance areas are part of the supplied requirements.
fileciteturn0file0L458-L479

------------------------------------------------------------------------

# 26. Notifications

Create a notification center.

Notification types:

-   Low stock
-   New order
-   Payment pending
-   Customer birthday
-   Customer anniversary
-   Repair ready
-   Purchase due
-   Supplier payment due
-   Stock mismatch
-   New customer

Use realistic timestamps and severity indicators.

The source specifies this centralized notification system.
fileciteturn0file0L480-L491

------------------------------------------------------------------------

# 27. Loyalty

Create **JSS Gold Rewards**.

Show:

-   Available points
-   Redeemable value
-   Membership tier
-   Points earned
-   Points redeemed
-   Expiry

Example:

``` text
Available Points: 2,450
Redeemable Value: ₹2,450
```

Tiers:

-   Silver
-   Gold
-   Platinum

Admin settings:

-   Points per ₹100
-   Redemption rules
-   Expiry
-   Membership tiers

The loyalty requirements are defined in the source.
fileciteturn0file0L492-L506

------------------------------------------------------------------------

# 28. Reports Centre

Create a centralized reports screen.

### Sales

-   Sales Report
-   Product Sales
-   Category Sales
-   Employee Sales
-   Customer Sales

### Inventory

-   Current Stock
-   Stock Ledger
-   Stock Valuation
-   Stock In
-   Stock Out
-   Low Stock
-   Dead Stock

### Finance

-   Profit/Loss
-   Receivables
-   Payables
-   Payment Collection

### Customer

-   Customer Purchase History
-   Top Customers
-   New Customers
-   Returning Customers

### Jewellery

-   Gold Stock
-   Silver Stock
-   Diamond Stock
-   Purity-wise Stock
-   Weight-wise Stock

Every report should visually provide:

`Filter → View → Export Excel/PDF → Print`

For this demo, export buttons can simulate successful export with a
toast. fileciteturn0file0L507-L540

------------------------------------------------------------------------

# 29. Audit Trail

Create an audit log page.

Example:

``` text
Suprime — Admin
Changed Gold Rate
₹6,850/g → ₹6,920/g
11 Aug 2026 — 10:32 AM
```

Other events:

-   Invoice edits
-   Deleted records
-   Stock adjustments
-   Price changes
-   Customer changes
-   User login/logout

Add filters:

-   User
-   Action
-   Module
-   Date
-   Severity

The source explicitly identifies audit trail as important for an ERP.
fileciteturn0file0L541-L556

------------------------------------------------------------------------

# 30. Settings

Create a settings area with tabs.

## Business Settings

-   JSS Jewelers information
-   Logo
-   Address
-   GSTIN
-   Invoice prefix
-   Tax settings

## Jewellery Settings

-   Metal rates
-   Purity
-   Making charge rules
-   Wastage rules
-   Stone pricing

## Invoice Settings

-   Invoice template
-   Terms & conditions
-   Tax configuration

## User Settings

-   Roles
-   Permissions
-   Branches

These categories are specified in the source.
fileciteturn0file0L557-L578

------------------------------------------------------------------------

# 31. Category Management

Create a category hierarchy.

Example:

### Gold Jewellery

-   Gold Rings
-   Gold Chains
-   Gold Necklaces
-   Gold Earrings
-   Gold Bangles
-   Gold Bracelets
-   Gold Pendants

### Diamond Jewellery

-   Diamond Rings
-   Diamond Earrings
-   Diamond Necklaces
-   Diamond Bracelets

### Silver Jewellery

-   Silver Anklets
-   Silver Rings
-   Silver Chains
-   Silver Articles

Category cards should show:

-   Product count
-   Sales
-   Stock value
-   Best-selling product

The source requires category hierarchy and category performance
information. fileciteturn0file0L102-L127

------------------------------------------------------------------------

# 32. Important Demo Interactions

Although this is frontend-only, the application should behave like a
real ERP.

Implement local state interactions such as:

### Product flow

Create product → product appears in catalogue.

### Stock flow

Stock In 10 units → stock becomes 10.

### Customer flow

Create customer → customer appears in CRM.

### POS flow

Add product → cart updates → totals calculate.

### Invoice flow

Generate invoice → invoice appears in invoice list.

### Stock deduction

If stock is 10 and customer purchases 1:

`10 → 9`

### CRM update

Customer purchase history updates.

### Analytics update

Sales count/revenue changes.

### Repair flow

Create repair → status changes through pipeline.

### Exchange flow

Old jewellery value + new jewellery price → payable amount updates.

### Metal rate flow

Update gold rate → pricing preview recalculates.

These integrated interactions are the core of the recommended demo
workflow. fileciteturn0file0L643-L665

------------------------------------------------------------------------

# 33. Recommended Demo Journey

The demo should be designed around one story.

Do not just click random menu items.

Use this sequence:

### Step 1 --- Dashboard

Owner sees:

-   Sales
-   Stock
-   Profit
-   Best sellers
-   Metal rates

### Step 2 --- Product

Open a Gold Ring and demonstrate:

-   Purity
-   Weight
-   Making charge
-   Wastage
-   Dynamic price

### Step 3 --- Stock In

Receive:

`10 units`

from a supplier.

### Step 4 --- Customer

Create:

`Rahul Sharma`

### Step 5 --- POS

Rahul purchases the Gold Ring.

### Step 6 --- Invoice

Generate the jewellery GST invoice.

### Step 7 --- Stock

Show:

`10 → 9`

### Step 8 --- CRM

Open Rahul's profile and show the new purchase.

### Step 9 --- Analytics

Show increased:

-   Sales count
-   Revenue
-   Product performance

### Step 10 --- Exchange / Repair

Demonstrate how the same customer/product can later enter an exchange or
repair workflow.

This exact end-to-end concept is recommended by the requirements
document. fileciteturn0file0L643-L665

------------------------------------------------------------------------

# 34. Reusable UI Components

Create reusable components rather than duplicating markup.

At minimum:

``` text
AppShell
Sidebar
Topbar
PageHeader
KpiCard
StatCard
ChartCard
DataTable
SearchBar
FilterBar
StatusBadge
Modal
Drawer
Tabs
Dropdown
Select
DatePicker
CurrencyDisplay
WeightDisplay
MetalRateCard
ProductCard
ProductImage
CustomerAvatar
Timeline
ActivityFeed
EmptyState
LoadingState
Toast
ConfirmDialog
FormSection
FormField
PriceBreakdown
InvoicePreview
BarcodePreview
QRCodePreview
```

------------------------------------------------------------------------

# 35. Tables

Tables should look premium and usable.

Include:

-   Search
-   Filters
-   Sort
-   Pagination
-   Row actions
-   Bulk selection where appropriate
-   Status badges
-   Hover state
-   Responsive mobile behavior

Use realistic data.

Avoid giant tables that visually overwhelm the page.

------------------------------------------------------------------------

# 36. Forms

Forms should be organized into logical sections.

Use:

-   Labels
-   Helper text
-   Input validation
-   Selects
-   Searchable dropdowns
-   Currency formatting
-   Weight formatting
-   Required indicators

Use modals/drawers for quick-create operations where appropriate.

------------------------------------------------------------------------

# 37. Empty, Loading and Error States

Even with mock data, create polished states for:

-   Loading
-   Empty list
-   No search results
-   Error simulation
-   Successful action

Example empty state:

> No repair tickets found\
> Create your first repair ticket to start tracking jewellery services.

Never leave blank white areas.

------------------------------------------------------------------------

# 38. Toast Notifications

Every important action should produce feedback.

Examples:

-   "Product created successfully"
-   "Stock updated successfully"
-   "Invoice generated successfully"
-   "Payment recorded successfully"
-   "Gold rate updated"
-   "Customer added successfully"
-   "Repair status updated"

------------------------------------------------------------------------

# 39. Responsive Design

The demo must work on:

-   Desktop
-   Laptop
-   Tablet
-   Mobile

Desktop is the primary target because this is an ERP, but mobile/tablet
should not break.

On mobile:

-   Sidebar becomes drawer
-   Tables become cards or horizontally scroll
-   POS becomes stacked layout
-   KPI cards become responsive grid
-   Charts resize correctly

------------------------------------------------------------------------

# 40. Animation & Micro-interactions

Use subtle animations:

-   Page transitions
-   Card hover
-   Button hover
-   Modal entrance
-   Sidebar collapse
-   Dropdown entrance
-   Chart appearance
-   Toast appearance

Do not make the ERP feel like a marketing website.

Animations should improve polish, not distract.

------------------------------------------------------------------------

# 41. Data Consistency

All dummy data should feel internally consistent.

For example:

If a product says:

``` text
Stock: 6
```

its stock history should make sense.

If a customer says:

``` text
Orders: 12
Total Spending: ₹4,85,000
```

their history should contain believable purchases.

If dashboard sales says:

``` text
₹18.4L
```

analytics should have values in a similar range.

Do not generate random unrelated numbers across screens.

Create a coherent mock dataset.

------------------------------------------------------------------------

# 42. Important Product Dataset

Create at least 15--25 jewellery products.

Include:

### Gold

-   Gold Ring
-   Gold Chain
-   Gold Necklace
-   Gold Earrings
-   Gold Bangle
-   Gold Bracelet
-   Gold Pendant

### Diamond

-   Diamond Ring
-   Diamond Earrings
-   Diamond Necklace
-   Diamond Bracelet
-   Diamond Pendant

### Silver

-   Silver Anklet
-   Silver Ring
-   Silver Chain
-   Silver Articles

Every item should have different:

-   SKU
-   Purity
-   Weight
-   Price
-   Stock
-   Stone information

Use realistic jewellery images from a local asset set or generated
placeholders. Avoid broken external image URLs.

------------------------------------------------------------------------

# 43. Demo Quality Requirements

The final application should feel like a product that could actually be
shown to a jewellery-store owner.

### It must NOT feel like:

-   A generic admin template
-   A developer prototype
-   A collection of blank pages
-   A Bootstrap CRUD dashboard
-   A wireframe
-   A dark developer dashboard

### It SHOULD feel like:

-   Premium jewellery technology
-   Professional ERP
-   Clean
-   Modern
-   Trustworthy
-   Data-rich
-   Easy to navigate
-   Client-ready

------------------------------------------------------------------------

# 44. Build Priorities

If time is limited, prioritize in this order:

## Priority 1 --- Must look excellent

1.  Dashboard
2.  POS / Billing
3.  Product Catalogue
4.  Product Detail
5.  CRM / Customer 360°
6.  Inventory
7.  Invoice Preview

## Priority 2 --- Important business workflows

8.  Purchase
9.  Exchange
10. Gold Buyback
11. Repair & Service
12. Analytics
13. Metal Rates

## Priority 3 --- Supporting ERP modules

14. Suppliers
15. Employees / RBAC
16. Branches
17. Finance
18. Loyalty
19. Reports
20. Audit Logs
21. Settings

------------------------------------------------------------------------

# 45. Development Rules for Claude

When implementing this project:

1.  First inspect the existing project structure.
2.  Do not delete working configuration without a reason.
3.  Build the application incrementally.
4.  Keep components reusable.
5.  Keep mock data centralized.
6.  Keep TypeScript types clean.
7.  Avoid massive single-file components.
8.  Do not duplicate UI patterns.
9.  Use consistent spacing and typography.
10. Make every route visually complete.
11. Avoid "Coming Soon" pages.
12. Use realistic dummy data.
13. Ensure all navigation links work.
14. Ensure modals and forms open correctly.
15. Ensure mock CRUD actions update the UI.
16. Keep the design consistent across all modules.
17. Test every major workflow after implementation.
18. Fix TypeScript/build errors before considering the task complete.
19. Check responsive layouts.
20. Do a final visual polish pass.

------------------------------------------------------------------------

# 46. Final Acceptance Checklist

Before finishing, verify:

## Navigation

-   [ ] Every sidebar item opens a real page.
-   [ ] Active navigation state works.
-   [ ] Sidebar collapse works.
-   [ ] Mobile navigation works.

## Dashboard

-   [ ] KPI cards work.
-   [ ] Charts render.
-   [ ] Quick actions work.
-   [ ] Metal rates widget works.
-   [ ] Notifications work.

## Products

-   [ ] Product list works.
-   [ ] Search works.
-   [ ] Filters work.
-   [ ] Product detail works.
-   [ ] Add product works.
-   [ ] Pricing calculation works.

## Inventory

-   [ ] Stock list works.
-   [ ] Stock in works.
-   [ ] Stock out works.
-   [ ] Ledger works.
-   [ ] Low stock indicators work.

## POS

-   [ ] Product search works.
-   [ ] Product can be added to cart.
-   [ ] Cart totals calculate.
-   [ ] Customer selection works.
-   [ ] Payment selection works.
-   [ ] Invoice preview works.

## CRM

-   [ ] Customer list works.
-   [ ] Customer creation works.
-   [ ] Customer 360 works.
-   [ ] Purchase history works.
-   [ ] Loyalty information works.

## Jewellery Services

-   [ ] Exchange calculation works.
-   [ ] Gold buyback workflow works.
-   [ ] Repair tickets work.
-   [ ] Repair status changes work.

## Analytics

-   [ ] Charts render.
-   [ ] Date filters work.
-   [ ] Best sellers work.
-   [ ] Product performance works.

## Administration

-   [ ] Employee list works.
-   [ ] Permission matrix works.
-   [ ] Branch selector works.
-   [ ] Audit logs work.
-   [ ] Settings work.

## Quality

-   [ ] No broken routes.
-   [ ] No console errors.
-   [ ] No TypeScript errors.
-   [ ] No broken images.
-   [ ] No obvious placeholder content.
-   [ ] Responsive layouts work.
-   [ ] Neomorphic design is consistent.
-   [ ] Currency uses INR.
-   [ ] Jewellery terminology is consistent.
-   [ ] Main demo workflow works end-to-end.

------------------------------------------------------------------------

# 47. Final Instruction

Build this as a **high-quality client presentation demo**, not as a
basic CRUD application.

The most important thing is that the client should be able to navigate
through the application and immediately understand:

**"This ERP understands how a jewellery business actually operates."**

The frontend should communicate that products, jewellery attributes,
stock, sales, customers, invoices, payments, exchanges, buybacks,
repairs, analytics and audit history are all connected.

The foundational jewellery inventory concept should remain:

``` text
SKU
→ Purity
→ Gross Weight
→ Net Weight
→ Stone Weight
→ Making Charge
→ Wastage
→ Cost
→ Selling Price
→ Barcode
→ Current Status
```

That structure is specifically highlighted as the foundation that
connects stock, billing, CRM, exchange, buyback, analytics and audit
history. fileciteturn0file0L666-L670

Start by building the application shell, mock data layer, routing,
design system, and Dashboard. Then implement the demo workflow from
Product → Stock In → Customer → POS → Invoice → Stock Update → CRM →
Analytics before expanding into the remaining modules.
