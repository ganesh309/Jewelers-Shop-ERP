export type RepairStatus = 'Received' | 'Inspection' | 'In Repair' | 'Ready' | 'Delivered'

export interface RepairTicket {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  product: string
  sku: string
  problem: string
  receivedDate: string
  expectedDelivery: string
  assignedTo: string
  estimatedCost: number
  status: RepairStatus
  notes: { date: string; note: string; by: string }[]
  branch: string
}

export interface Exchange {
  id: string
  date: string
  customerId: string
  customerName: string
  oldItem: string
  oldWeight: number
  oldPurity: string
  marketRate: number
  deductionPercent: number
  meltingValue: number
  exchangeValue: number
  newItem: string
  newItemPrice: number
  payableAmount: number
  status: 'Completed' | 'Pending'
}

export interface Buyback {
  id: string
  date: string
  customerId: string
  customerName: string
  item: string
  grossWeight: number
  netWeight: number
  purity: string
  goldRate: number
  deductionPercent: number
  finalValue: number
  paymentMethod: string
  status: 'Completed' | 'Pending'
}

export interface CustomOrder {
  id: string
  date: string
  customerName: string
  customerPhone: string
  itemType: string
  description: string
  metalType: string
  purity: string
  estimatedWeight: number
  advancePaid: number
  estimatedTotal: number
  expectedDelivery: string
  assignedTo: string
  status: 'Design' | 'Approved' | 'In Making' | 'Quality Check' | 'Ready' | 'Delivered'
}
