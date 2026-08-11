export interface Supplier {
  id: string
  name: string
  contactPerson: string
  phone: string
  email: string
  gstin: string
  address: string
  bankName: string
  accountNumber: string
  ifsc: string
  outstanding: number
  totalPurchases: number
  status: 'Active' | 'Inactive'
}

export interface PurchaseItem {
  product: string
  qty: number
  weight: number
  purity: string
  rate: number
  makingCharge: number
  total: number
}

export interface Purchase {
  id: string
  invoiceNumber: string
  date: string
  supplierId: string
  supplierName: string
  items: PurchaseItem[]
  subtotal: number
  discount: number
  gst: number
  total: number
  paid: number
  outstanding: number
  status: 'Paid' | 'Partial' | 'Unpaid'
  branch: string
}

export interface PurchaseOrder {
  id: string
  poNumber: string
  date: string
  supplierName: string
  items: number
  expectedDelivery: string
  total: number
  status: 'Draft' | 'Sent' | 'Confirmed' | 'Received' | 'Cancelled'
}

export interface PurchaseReturn {
  id: string
  date: string
  purchaseInvoice: string
  supplierName: string
  product: string
  qty: number
  reason: string
  amount: number
  type: 'Full' | 'Partial'
  status: 'Completed' | 'Pending'
}
