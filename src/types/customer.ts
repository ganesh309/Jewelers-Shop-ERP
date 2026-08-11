export type CustomerSegment = 'New' | 'Returning' | 'High Value'
export type LoyaltyTier = 'Silver' | 'Gold' | 'Platinum'

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  segment: CustomerSegment
  totalPurchases: number
  totalSpending: number
  orders: number
  outstanding: number
  loyaltyPoints: number
  loyaltyTier: LoyaltyTier
  lastPurchase: string
  joinedDate: string
  birthday: string
  anniversary: string
  branch: string
}

export interface OwnedItem {
  id: string
  customerId: string
  productName: string
  sku: string
  weight: number
  diamondCarat?: number
  purchasePrice: number
  purchaseDate: string
  timeline: { event: 'Purchase' | 'Exchange' | 'Repair' | 'Return' | 'Upgrade'; date: string; note: string }[]
}

export interface FollowUp {
  id: string
  customerId: string
  customerName: string
  type: 'Birthday' | 'Anniversary' | 'Payment Due' | 'Repair Ready' | 'Custom Order' | 'General'
  note: string
  dueDate: string
  status: 'Pending' | 'Done' | 'Overdue'
  assignedTo: string
}

export interface Communication {
  id: string
  date: string
  channel: 'Call' | 'WhatsApp' | 'SMS' | 'Email' | 'Visit'
  note: string
}
