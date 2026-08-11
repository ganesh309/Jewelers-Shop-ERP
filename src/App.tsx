import { Routes, Route } from 'react-router-dom'
import AppShell from './layouts/AppShell'
import Dashboard from './pages/Dashboard'
import Pos from './pages/sales/Pos'
import Invoices from './pages/sales/Invoices'
import SalesReturns from './pages/sales/SalesReturns'
import Payments from './pages/sales/Payments'
import Products from './pages/inventory/Products'
import ProductDetail from './pages/inventory/ProductDetail'
import ProductCreate from './pages/inventory/ProductCreate'
import Stock from './pages/inventory/Stock'
import StockIn from './pages/inventory/StockIn'
import StockOut from './pages/inventory/StockOut'
import StockTransfer from './pages/inventory/StockTransfer'
import Barcode from './pages/inventory/Barcode'
import Categories from './pages/inventory/Categories'
import Suppliers from './pages/purchase/Suppliers'
import PurchaseOrders from './pages/purchase/PurchaseOrders'
import Purchases from './pages/purchase/Purchases'
import PurchaseReturns from './pages/purchase/PurchaseReturns'
import Customers from './pages/crm/Customers'
import Customer360 from './pages/crm/Customer360'
import Loyalty from './pages/crm/Loyalty'
import FollowUps from './pages/crm/FollowUps'
import Exchange from './pages/services/Exchange'
import Buyback from './pages/services/Buyback'
import Repairs from './pages/services/Repairs'
import CustomOrders from './pages/services/CustomOrders'
import SalesAnalytics from './pages/analytics/SalesAnalytics'
import BestSellers from './pages/analytics/BestSellers'
import ProductPerformance from './pages/analytics/ProductPerformance'
import CustomerAnalytics from './pages/analytics/CustomerAnalytics'
import ProfitAnalytics from './pages/analytics/ProfitAnalytics'
import Expenses from './pages/finance/Expenses'
import Receivables from './pages/finance/Receivables'
import Payables from './pages/finance/Payables'
import Accounts from './pages/finance/Accounts'
import Reports from './pages/reports/Reports'
import Employees from './pages/admin/Employees'
import Roles from './pages/admin/Roles'
import Branches from './pages/admin/Branches'
import AuditLogs from './pages/admin/AuditLogs'
import Settings from './pages/admin/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pos" element={<Pos />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/sales-returns" element={<SalesReturns />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/new" element={<ProductCreate />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/stock" element={<Stock />} />
        <Route path="/stock-in" element={<StockIn />} />
        <Route path="/stock-out" element={<StockOut />} />
        <Route path="/stock-transfer" element={<StockTransfer />} />
        <Route path="/barcode" element={<Barcode />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/purchase-orders" element={<PurchaseOrders />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/purchase-returns" element={<PurchaseReturns />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/customer-360" element={<Customer360 />} />
        <Route path="/loyalty" element={<Loyalty />} />
        <Route path="/follow-ups" element={<FollowUps />} />
        <Route path="/exchange" element={<Exchange />} />
        <Route path="/buyback" element={<Buyback />} />
        <Route path="/repairs" element={<Repairs />} />
        <Route path="/custom-orders" element={<CustomOrders />} />
        <Route path="/analytics/sales" element={<SalesAnalytics />} />
        <Route path="/analytics/best-sellers" element={<BestSellers />} />
        <Route path="/analytics/products" element={<ProductPerformance />} />
        <Route path="/analytics/customers" element={<CustomerAnalytics />} />
        <Route path="/analytics/profit" element={<ProfitAnalytics />} />
        <Route path="/finance/expenses" element={<Expenses />} />
        <Route path="/finance/receivables" element={<Receivables />} />
        <Route path="/finance/payables" element={<Payables />} />
        <Route path="/finance/accounts" element={<Accounts />} />
        <Route path="/reports/:category" element={<Reports />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
