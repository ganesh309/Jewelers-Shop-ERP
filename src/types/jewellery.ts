export type MetalType = 'Gold' | 'Silver' | 'Diamond' | 'Platinum'
export type Purity = '24K' | '22K' | '18K' | '14K' | '925 Silver' | 'VS1' | 'VVS1' | 'SI1'
export type ProductStatus = 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Discontinued'

export interface StoneDetails {
  stoneType: string
  numberOfStones: number
  carat: number
  cut: string
  colour: string
  clarity: string
  certificationNumber: string
}

export interface Product {
  id: string
  sku: string
  name: string
  image: string
  category: string
  subCategory: string
  collection: string
  description: string
  jewelleryType: string
  metalType: MetalType
  purity: string
  grossWeight: number
  netWeight: number
  stoneWeight: number
  diamondWeight: number
  makingCharge: number
  wastagePercent: number
  wastageWeight: number
  stone?: StoneDetails
  hsn: string
  costPrice: number
  sellingPrice: number
  barcode: string
  stockQuantity: number
  status: ProductStatus
  branch: string
  soldCount: number
  revenue: number
  profit: number
  lastSold: string
}

export interface MetalRate {
  metal: string
  purity: string
  rate: number
  previousRate: number
  unit: string
  history: { date: string; rate: number }[]
}

export interface Category {
  id: string
  name: string
  icon: string
  subCategories: string[]
  productCount: number
  sales: number
  stockValue: number
  bestSeller: string
}
