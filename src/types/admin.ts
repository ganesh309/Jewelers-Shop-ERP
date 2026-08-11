export type Role =
  | 'Super Admin'
  | 'Owner'
  | 'Manager'
  | 'Sales Executive'
  | 'Accountant'
  | 'Inventory Manager'
  | 'Cashier'

export interface Employee {
  id: string
  name: string
  role: Role
  branch: string
  phone: string
  email: string
  joinedDate: string
  status: 'Active' | 'On Leave' | 'Inactive'
  salesThisMonth: number
  invoicesThisMonth: number
  target: number
}

export interface Branch {
  id: string
  name: string
  code: string
  address: string
  phone: string
  manager: string
  stockValue: number
  salesThisMonth: number
  purchasesThisMonth: number
  employees: number
  customers: number
  cashBalance: number
  status: 'Active' | 'Inactive'
}

export interface AuditLog {
  id: string
  user: string
  role: string
  action: string
  module: string
  detail: string
  before?: string
  after?: string
  date: string
  time: string
  severity: 'Info' | 'Warning' | 'Critical'
}

export interface AppNotification {
  id: string
  type:
    | 'Low Stock'
    | 'New Order'
    | 'Payment Pending'
    | 'Birthday'
    | 'Anniversary'
    | 'Repair Ready'
    | 'Purchase Due'
    | 'Supplier Payment'
    | 'Stock Mismatch'
    | 'New Customer'
  title: string
  message: string
  time: string
  severity: 'info' | 'warning' | 'critical' | 'success'
  read: boolean
}

export interface Expense {
  id: string
  date: string
  category: 'Purchase' | 'Salary' | 'Rent' | 'Utilities' | 'Marketing' | 'Other'
  description: string
  amount: number
  paymentMethod: string
  branch: string
  approvedBy: string
}
