import {
  LayoutDashboard, ShoppingCart, FileText, Undo2, CreditCard, Gem, Boxes, PackagePlus, PackageMinus,
  ArrowLeftRight, QrCode, Truck, ClipboardList, ShoppingBag, PackageX, Users, UserCircle, Award, BellRing,
  Repeat, Coins, Wrench, Hammer, TrendingUp, Trophy, BarChart3, PieChart, LineChart, Receipt, ArrowDownToLine,
  ArrowUpFromLine, Landmark, FileBarChart, FileSpreadsheet, FileCheck, FileHeart, FilePieChart, IdCard,
  ShieldCheck, GitBranch, ScrollText, Settings, FolderTree,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

export interface NavSection {
  label: string
  items: NavItem[]
}

export const navSections: NavSection[] = [
  {
    label: 'Dashboard',
    items: [{ label: 'Dashboard', path: '/', icon: LayoutDashboard }],
  },
  {
    label: 'Sales',
    items: [
      { label: 'POS / Billing', path: '/pos', icon: ShoppingCart },
      { label: 'Invoices', path: '/invoices', icon: FileText },
      { label: 'Sales Returns', path: '/sales-returns', icon: Undo2 },
      { label: 'Payments', path: '/payments', icon: CreditCard },
    ],
  },
  {
    label: 'Inventory',
    items: [
      { label: 'Products', path: '/products', icon: Gem },
      { label: 'Stock', path: '/stock', icon: Boxes },
      { label: 'Stock In', path: '/stock-in', icon: PackagePlus },
      { label: 'Stock Out', path: '/stock-out', icon: PackageMinus },
      { label: 'Stock Transfer', path: '/stock-transfer', icon: ArrowLeftRight },
      { label: 'Barcode / QR', path: '/barcode', icon: QrCode },
      { label: 'Categories', path: '/categories', icon: FolderTree },
    ],
  },
  {
    label: 'Purchase',
    items: [
      { label: 'Suppliers', path: '/suppliers', icon: Truck },
      { label: 'Purchase Orders', path: '/purchase-orders', icon: ClipboardList },
      { label: 'Purchases', path: '/purchases', icon: ShoppingBag },
      { label: 'Purchase Returns', path: '/purchase-returns', icon: PackageX },
    ],
  },
  {
    label: 'CRM',
    items: [
      { label: 'Customers', path: '/customers', icon: Users },
      { label: 'Customer 360°', path: '/customer-360', icon: UserCircle },
      { label: 'Loyalty', path: '/loyalty', icon: Award },
      { label: 'Follow-ups', path: '/follow-ups', icon: BellRing },
    ],
  },
  {
    label: 'Jewellery Services',
    items: [
      { label: 'Exchange', path: '/exchange', icon: Repeat },
      { label: 'Gold Buyback', path: '/buyback', icon: Coins },
      { label: 'Repair & Service', path: '/repairs', icon: Wrench },
      { label: 'Custom Orders', path: '/custom-orders', icon: Hammer },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { label: 'Sales Analytics', path: '/analytics/sales', icon: TrendingUp },
      { label: 'Best Sellers', path: '/analytics/best-sellers', icon: Trophy },
      { label: 'Product Performance', path: '/analytics/products', icon: BarChart3 },
      { label: 'Customer Analytics', path: '/analytics/customers', icon: PieChart },
      { label: 'Profit Analytics', path: '/analytics/profit', icon: LineChart },
    ],
  },
  {
    label: 'Finance',
    items: [
      { label: 'Expenses', path: '/finance/expenses', icon: Receipt },
      { label: 'Receivables', path: '/finance/receivables', icon: ArrowDownToLine },
      { label: 'Payables', path: '/finance/payables', icon: ArrowUpFromLine },
      { label: 'Accounts', path: '/finance/accounts', icon: Landmark },
    ],
  },
  {
    label: 'Reports',
    items: [
      { label: 'Sales Reports', path: '/reports/sales', icon: FileBarChart },
      { label: 'Inventory Reports', path: '/reports/inventory', icon: FileSpreadsheet },
      { label: 'GST Reports', path: '/reports/gst', icon: FileCheck },
      { label: 'Customer Reports', path: '/reports/customers', icon: FileHeart },
      { label: 'Financial Reports', path: '/reports/financial', icon: FilePieChart },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'Employees', path: '/employees', icon: IdCard },
      { label: 'Roles & Permissions', path: '/roles', icon: ShieldCheck },
      { label: 'Branches', path: '/branches', icon: GitBranch },
      { label: 'Audit Logs', path: '/audit-logs', icon: ScrollText },
      { label: 'Settings', path: '/settings', icon: Settings },
    ],
  },
]
