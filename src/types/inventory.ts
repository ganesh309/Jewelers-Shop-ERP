export type StockMovementType = 'Stock In' | 'Stock Out' | 'Transfer' | 'Adjustment'
export type StockOutReason =
  | 'Sale'
  | 'Return to supplier'
  | 'Manufacturing issue'
  | 'Damage'
  | 'Loss'
  | 'Branch transfer'
  | 'Internal adjustment'

export interface StockLedgerEntry {
  id: string
  date: string
  productId: string
  productName: string
  sku: string
  opening: number
  stockIn: number
  stockOut: number
  current: number
  grossWeight: number
  netWeight: number
  value: number
  reference: string
  user: string
  type: StockMovementType
  reason?: string
  branch: string
}

export interface StockTransfer {
  id: string
  date: string
  productName: string
  sku: string
  qty: number
  fromBranch: string
  toBranch: string
  status: 'In Transit' | 'Completed' | 'Pending'
  initiatedBy: string
}
