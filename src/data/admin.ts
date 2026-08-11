import type { Employee, Branch, AuditLog, AppNotification, Expense, Role } from '../types/admin'

export const initialEmployees: Employee[] = [
  { id: 'EMP-01', name: 'Suprime Adhikari', role: 'Super Admin', branch: 'Durgapur', phone: '+91 98311 00001', email: 'suprime@jssjewelers.in', joinedDate: '2022-01-10', status: 'Active', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
  { id: 'EMP-02', name: 'Sanjay Jain', role: 'Owner', branch: 'Durgapur', phone: '+91 98311 00002', email: 'sanjay@jssjewelers.in', joinedDate: '2022-01-10', status: 'Active', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
  { id: 'EMP-03', name: 'Rajesh Verma', role: 'Inventory Manager', branch: 'Durgapur', phone: '+91 98311 00003', email: 'rajesh@jssjewelers.in', joinedDate: '2022-06-15', status: 'Active', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
  { id: 'EMP-04', name: 'Amit Kumar', role: 'Sales Executive', branch: 'Durgapur', phone: '+91 98311 00004', email: 'amit@jssjewelers.in', joinedDate: '2023-03-01', status: 'Active', salesThisMonth: 501000, invoicesThisMonth: 9, target: 800000 },
  { id: 'EMP-05', name: 'Pooja Singh', role: 'Cashier', branch: 'Durgapur', phone: '+91 98311 00005', email: 'pooja@jssjewelers.in', joinedDate: '2023-08-20', status: 'Active', salesThisMonth: 74000, invoicesThisMonth: 4, target: 200000 },
  { id: 'EMP-06', name: 'Rina Dutta', role: 'Sales Executive', branch: 'Kolkata', phone: '+91 98311 00006', email: 'rina@jssjewelers.in', joinedDate: '2023-11-05', status: 'Active', salesThisMonth: 359500, invoicesThisMonth: 6, target: 700000 },
  { id: 'EMP-07', name: 'Manoj Yadav', role: 'Sales Executive', branch: 'Asansol', phone: '+91 98311 00007', email: 'manoj@jssjewelers.in', joinedDate: '2024-02-12', status: 'Active', salesThisMonth: 96000, invoicesThisMonth: 5, target: 400000 },
  { id: 'EMP-08', name: 'Sunita Devi', role: 'Manager', branch: 'Kolkata', phone: '+91 98311 00008', email: 'sunita@jssjewelers.in', joinedDate: '2022-09-01', status: 'Active', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
  { id: 'EMP-09', name: 'Debasish Ghosh', role: 'Accountant', branch: 'Durgapur', phone: '+91 98311 00009', email: 'debasish@jssjewelers.in', joinedDate: '2023-01-16', status: 'Active', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
  { id: 'EMP-10', name: 'Gopal Karmakar', role: 'Inventory Manager', branch: 'Durgapur', phone: '+91 98311 00010', email: 'gopal@jssjewelers.in', joinedDate: '2022-04-25', status: 'On Leave', salesThisMonth: 0, invoicesThisMonth: 0, target: 0 },
]

export const initialBranches: Branch[] = [
  {
    id: 'BR-01',
    name: 'Durgapur',
    code: 'JSS-DGP',
    address: 'City Centre, Durgapur, West Bengal 713216',
    phone: '+91 343 254 8800',
    manager: 'Sanjay Jain',
    stockValue: 18650000,
    salesThisMonth: 2264500,
    purchasesThisMonth: 4825550,
    employees: 6,
    customers: 4,
    cashBalance: 385000,
    status: 'Active',
  },
  {
    id: 'BR-02',
    name: 'Kolkata',
    code: 'JSS-KOL',
    address: '86 Rash Behari Avenue, Kolkata, West Bengal 700026',
    phone: '+91 33 2461 7700',
    manager: 'Sunita Devi',
    stockValue: 14280000,
    salesThisMonth: 1804500,
    purchasesThisMonth: 1613804,
    employees: 3,
    customers: 4,
    cashBalance: 292000,
    status: 'Active',
  },
  {
    id: 'BR-03',
    name: 'Asansol',
    code: 'JSS-ASN',
    address: 'GT Road, Murgasol, Asansol, West Bengal 713303',
    phone: '+91 341 225 6600',
    manager: 'Manoj Yadav',
    stockValue: 6120000,
    salesThisMonth: 587000,
    purchasesThisMonth: 402000,
    employees: 2,
    customers: 3,
    cashBalance: 148000,
    status: 'Active',
  },
]

export const initialAuditLogs: AuditLog[] = [
  { id: 'AUD-01', user: 'Suprime Adhikari', role: 'Super Admin', action: 'Changed Gold Rate', module: 'Metal Rates', detail: '22K gold rate updated', before: '₹6,290/g', after: '₹6,350/g', date: '2026-08-11', time: '10:32 AM', severity: 'Warning' },
  { id: 'AUD-02', user: 'Suprime Adhikari', role: 'Super Admin', action: 'Changed Gold Rate', module: 'Metal Rates', detail: '24K gold rate updated', before: '₹6,850/g', after: '₹6,920/g', date: '2026-08-11', time: '10:32 AM', severity: 'Warning' },
  { id: 'AUD-03', user: 'Amit Kumar', role: 'Sales Executive', action: 'Created Invoice', module: 'Sales', detail: 'INV-2026-1024 for Rahul Sharma — ₹62,500', date: '2026-08-10', time: '06:35 PM', severity: 'Info' },
  { id: 'AUD-04', user: 'Rajesh Verma', role: 'Inventory Manager', action: 'Stock Adjustment', module: 'Inventory', detail: 'GCN-8801 Gold Coin stock-in +5 units (PUR-501)', date: '2026-08-11', time: '09:20 AM', severity: 'Info' },
  { id: 'AUD-05', user: 'Debasish Ghosh', role: 'Accountant', action: 'Recorded Payment', module: 'Finance', detail: 'PAY-901 ₹50,000 UPI from Meera Agarwal', date: '2026-08-11', time: '10:05 AM', severity: 'Info' },
  { id: 'AUD-06', user: 'Sunita Devi', role: 'Manager', action: 'Edited Invoice', module: 'Sales', detail: 'INV-2026-1020 discount corrected ₹4,000 → ₹5,000', before: '₹4,000', after: '₹5,000', date: '2026-08-08', time: '11:20 AM', severity: 'Warning' },
  { id: 'AUD-07', user: 'Manoj Yadav', role: 'Sales Executive', action: 'Deleted Record', module: 'CRM', detail: 'Removed duplicate customer entry CUS-1097', date: '2026-08-07', time: '03:44 PM', severity: 'Critical' },
  { id: 'AUD-08', user: 'Rina Dutta', role: 'Sales Executive', action: 'Price Change', module: 'Products', detail: 'GE-4425 selling price revised ₹33,400 → ₹34,200', before: '₹33,400', after: '₹34,200', date: '2026-08-05', time: '12:10 PM', severity: 'Warning' },
  { id: 'AUD-09', user: 'Pooja Singh', role: 'Cashier', action: 'User Login', module: 'Auth', detail: 'Login from POS terminal DGP-02', date: '2026-08-11', time: '09:58 AM', severity: 'Info' },
  { id: 'AUD-10', user: 'Sanjay Jain', role: 'Owner', action: 'Customer Change', module: 'CRM', detail: 'Upgraded Meera Agarwal to Platinum tier', date: '2026-08-04', time: '05:15 PM', severity: 'Info' },
  { id: 'AUD-11', user: 'Suprime Adhikari', role: 'Super Admin', action: 'User Logout', module: 'Auth', detail: 'Session ended — admin console', date: '2026-08-10', time: '08:30 PM', severity: 'Info' },
  { id: 'AUD-12', user: 'Rajesh Verma', role: 'Inventory Manager', action: 'Stock Adjustment', module: 'Inventory', detail: 'SR-2240 damage write-off −1 unit', date: '2026-08-04', time: '02:20 PM', severity: 'Warning' },
]

export const initialNotifications: AppNotification[] = [
  { id: 'NTF-01', type: 'Low Stock', title: 'Low stock alert', message: 'Temple Gold Necklace (GN-3304) is down to 3 units.', time: '2026-08-11T09:45:00', severity: 'warning', read: false },
  { id: 'NTF-02', type: 'Payment Pending', title: 'Payment overdue', message: 'Vikram Banerjee has ₹12,400 outstanding for 9 days.', time: '2026-08-11T09:00:00', severity: 'critical', read: false },
  { id: 'NTF-03', type: 'Repair Ready', title: 'Repair ready for delivery', message: 'REP-2216 Gold Bangle Pair polish complete — notify Ishita Chatterjee.', time: '2026-08-11T08:30:00', severity: 'success', read: false },
  { id: 'NTF-04', type: 'Birthday', title: 'Customer birthday soon', message: 'Ananya Sen’s birthday on 14 Aug — send greetings & offer.', time: '2026-08-11T08:00:00', severity: 'info', read: false },
  { id: 'NTF-05', type: 'Supplier Payment', title: 'Supplier payment due', message: '₹3,19,700 due to Kalyan Gold House against KGH/2026/4482.', time: '2026-08-10T17:00:00', severity: 'warning', read: true },
  { id: 'NTF-06', type: 'New Order', title: 'Custom order ready', message: 'CO-3099 Engagement Ring passed QC — schedule delivery to Arjun Mehta.', time: '2026-08-10T15:20:00', severity: 'success', read: true },
  { id: 'NTF-07', type: 'New Customer', title: 'New customer added', message: 'Sneha Roy registered at Kolkata branch with first purchase ₹74,500.', time: '2026-08-08T13:25:00', severity: 'info', read: true },
  { id: 'NTF-08', type: 'Stock Mismatch', title: 'Stock mismatch flagged', message: 'Physical count of SR-2240 differs by 1 unit at Asansol.', time: '2026-08-07T18:40:00', severity: 'critical', read: true },
  { id: 'NTF-09', type: 'Anniversary', title: 'Customer anniversary', message: 'Meera Agarwal’s anniversary on 17 Aug — bridal preview invite.', time: '2026-08-07T10:00:00', severity: 'info', read: true },
  { id: 'NTF-10', type: 'Purchase Due', title: 'PO delivery expected', message: 'PO/2026/0114 from Kalyan Gold House arriving 16 Aug.', time: '2026-08-10T11:00:00', severity: 'info', read: true },
]

export const initialExpenses: Expense[] = [
  { id: 'EXP-01', date: '2026-08-10', category: 'Marketing', description: 'Festive campaign — local newspaper + social ads', amount: 45000, paymentMethod: 'Bank Transfer', branch: 'Durgapur', approvedBy: 'Sanjay Jain' },
  { id: 'EXP-02', date: '2026-08-08', category: 'Utilities', description: 'Electricity bill — Durgapur showroom (July)', amount: 28400, paymentMethod: 'UPI', branch: 'Durgapur', approvedBy: 'Debasish Ghosh' },
  { id: 'EXP-03', date: '2026-08-05', category: 'Rent', description: 'Showroom rent — Kolkata (August)', amount: 185000, paymentMethod: 'Bank Transfer', branch: 'Kolkata', approvedBy: 'Sanjay Jain' },
  { id: 'EXP-04', date: '2026-08-03', category: 'Salary', description: 'Staff salaries — July payroll', amount: 486000, paymentMethod: 'Bank Transfer', branch: 'Durgapur', approvedBy: 'Debasish Ghosh' },
  { id: 'EXP-05', date: '2026-08-02', category: 'Other', description: 'Insurance premium — stock & premises', amount: 62000, paymentMethod: 'Cheque', branch: 'Durgapur', approvedBy: 'Sanjay Jain' },
  { id: 'EXP-06', date: '2026-08-01', category: 'Utilities', description: 'Security & CCTV AMC — all branches', amount: 18500, paymentMethod: 'UPI', branch: 'Asansol', approvedBy: 'Debasish Ghosh' },
  { id: 'EXP-07', date: '2026-07-28', category: 'Purchase', description: 'Packaging material — premium boxes & pouches', amount: 34200, paymentMethod: 'Cash', branch: 'Durgapur', approvedBy: 'Rajesh Verma' },
]

export interface PermissionDef {
  key: string
  label: string
  module: string
}

export const permissionDefs: PermissionDef[] = [
  { key: 'create_invoice', label: 'Create Invoice', module: 'Sales' },
  { key: 'delete_invoice', label: 'Delete Invoice', module: 'Sales' },
  { key: 'apply_discount', label: 'Apply Discount', module: 'Sales' },
  { key: 'view_customers', label: 'View Customers', module: 'CRM' },
  { key: 'add_customers', label: 'Add Customers', module: 'CRM' },
  { key: 'change_gold_rate', label: 'Change Gold Rate', module: 'Rates' },
  { key: 'modify_stock', label: 'Modify Stock', module: 'Inventory' },
  { key: 'stock_transfer', label: 'Stock Transfer', module: 'Inventory' },
  { key: 'view_profit', label: 'View Profit Reports', module: 'Analytics' },
  { key: 'manage_purchases', label: 'Manage Purchases', module: 'Purchase' },
  { key: 'record_payments', label: 'Record Payments', module: 'Finance' },
  { key: 'manage_expenses', label: 'Manage Expenses', module: 'Finance' },
  { key: 'manage_employees', label: 'Manage Employees', module: 'Admin' },
  { key: 'view_audit_logs', label: 'View Audit Logs', module: 'Admin' },
  { key: 'manage_settings', label: 'Manage Settings', module: 'Admin' },
]

export const defaultRolePermissions: Record<Role, string[]> = {
  'Super Admin': permissionDefs.map((p) => p.key),
  Owner: permissionDefs.map((p) => p.key),
  Manager: ['create_invoice', 'apply_discount', 'view_customers', 'add_customers', 'modify_stock', 'stock_transfer', 'view_profit', 'manage_purchases', 'record_payments', 'manage_expenses', 'view_audit_logs'],
  'Sales Executive': ['create_invoice', 'view_customers', 'add_customers'],
  Accountant: ['view_customers', 'record_payments', 'manage_expenses', 'view_profit'],
  'Inventory Manager': ['modify_stock', 'stock_transfer', 'manage_purchases'],
  Cashier: ['create_invoice', 'view_customers', 'record_payments'],
}
