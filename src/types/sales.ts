export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Bank Transfer' | 'Cheque' | 'Mixed' | 'Credit'
export type InvoiceStatus = 'Paid' | 'Partial' | 'Unpaid' | 'Cancelled'

export interface InvoiceItem {
  productId: string
  name: string
  sku: string
  image: string
  hsn: string
  purity: string
  grossWeight: number
  netWeight: number
  qty: number
  rate: number
  makingCharge: number
  stoneCharge: number
  discount: number
  gst: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  date: string
  customerId: string
  customerName: string
  customerPhone: string
  items: InvoiceItem[]
  subtotal: number
  discount: number
  gstAmount: number
  total: number
  paid: number
  due: number
  paymentMethod: PaymentMethod
  status: InvoiceStatus
  branch: string
  employee: string
}

export interface Payment {
  id: string
  date: string
  invoiceNumber: string
  customerName: string
  amount: number
  method: PaymentMethod
  reference: string
  branch: string
  receivedBy: string
}

export interface SalesReturn {
  id: string
  date: string
  invoiceNumber: string
  customerName: string
  product: string
  sku: string
  reason: string
  amount: number
  status: 'Approved' | 'Pending' | 'Rejected'
}
