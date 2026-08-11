// Chart series for dashboard, analytics and reports.
// Values stay consistent with invoices/products (Aug month-to-date ≈ ₹46.6L across branches).

export const salesTrend14d = [
  { date: '29 Jul', sales: 286000, profit: 46500 },
  { date: '30 Jul', sales: 342000, profit: 55800 },
  { date: '31 Jul', sales: 198000, profit: 31200 },
  { date: '01 Aug', sales: 264000, profit: 42800 },
  { date: '02 Aug', sales: 312000, profit: 50400 },
  { date: '03 Aug', sales: 158000, profit: 24900 },
  { date: '04 Aug', sales: 226000, profit: 36100 },
  { date: '05 Aug', sales: 348000, profit: 57200 },
  { date: '06 Aug', sales: 231500, profit: 37400 },
  { date: '07 Aug', sales: 189000, profit: 29800 },
  { date: '08 Aug', sales: 432000, profit: 71500 },
  { date: '09 Aug', sales: 512000, profit: 84200 },
  { date: '10 Aug', sales: 385500, profit: 62800 },
  { date: '11 Aug', sales: 218000, profit: 35600 },
]

export const monthlySales = [
  { month: 'Sep 25', sales: 6420000, profit: 1027000, purchases: 4890000 },
  { month: 'Oct 25', sales: 9850000, profit: 1576000, purchases: 7420000 },
  { month: 'Nov 25', sales: 8940000, profit: 1430000, purchases: 6480000 },
  { month: 'Dec 25', sales: 7360000, profit: 1178000, purchases: 5210000 },
  { month: 'Jan 26', sales: 5980000, profit: 957000, purchases: 4360000 },
  { month: 'Feb 26', sales: 6540000, profit: 1046000, purchases: 4720000 },
  { month: 'Mar 26', sales: 7120000, profit: 1139000, purchases: 5180000 },
  { month: 'Apr 26', sales: 8260000, profit: 1322000, purchases: 6040000 },
  { month: 'May 26', sales: 7680000, profit: 1229000, purchases: 5520000 },
  { month: 'Jun 26', sales: 6890000, profit: 1102000, purchases: 4980000 },
  { month: 'Jul 26', sales: 7450000, profit: 1192000, purchases: 5390000 },
  { month: 'Aug 26', sales: 4656000, profit: 745000, purchases: 6841354 },
]

export const categorySales = [
  { category: 'Gold Jewellery', sales: 2612000, share: 56 },
  { category: 'Diamond Jewellery', sales: 1685000, share: 36 },
  { category: 'Silver Jewellery', sales: 359000, share: 8 },
]

export const bestSellers = [
  { name: 'Rope Gold Chain', sku: 'GC-1108', sold: 48, revenue: 5376000, profit: 849600 },
  { name: 'Solitaire Diamond Ring', sku: 'DR-1092', sold: 36, revenue: 4500000, profit: 756000 },
  { name: 'Jhumka Gold Earrings', sku: 'GE-4412', sold: 31, revenue: 2991500, profit: 430900 },
  { name: 'Link Gold Bracelet', sku: 'GBR-6618', sold: 27, revenue: 1668600, profit: 278100 },
  { name: 'Diamond Heart Pendant', sku: 'DP-5508', sold: 22, revenue: 1639000, profit: 257400 },
]

export const goldVsSilver = [
  { month: 'Mar', gold: 6180000, silver: 420000, diamond: 520000 },
  { month: 'Apr', gold: 7020000, silver: 510000, diamond: 730000 },
  { month: 'May', gold: 6440000, silver: 480000, diamond: 760000 },
  { month: 'Jun', gold: 5760000, silver: 390000, diamond: 740000 },
  { month: 'Jul', gold: 6210000, silver: 445000, diamond: 795000 },
  { month: 'Aug', gold: 2612000, silver: 359000, diamond: 1685000 },
]

export const paymentDistribution = [
  { method: 'UPI', value: 34 },
  { method: 'Cash', value: 22 },
  { method: 'Card', value: 18 },
  { method: 'Bank Transfer', value: 16 },
  { method: 'Credit / EMI', value: 7 },
  { method: 'Cheque', value: 3 },
]

export const newVsReturning = [
  { month: 'Mar', newCustomers: 18, returning: 42 },
  { month: 'Apr', newCustomers: 24, returning: 51 },
  { month: 'May', newCustomers: 21, returning: 48 },
  { month: 'Jun', newCustomers: 16, returning: 44 },
  { month: 'Jul', newCustomers: 19, returning: 47 },
  { month: 'Aug', newCustomers: 11, returning: 28 },
]

export const stockMovement = [
  { week: 'Wk 1 Jul', stockIn: 84, stockOut: 62 },
  { week: 'Wk 2 Jul', stockIn: 56, stockOut: 71 },
  { week: 'Wk 3 Jul', stockIn: 92, stockOut: 58 },
  { week: 'Wk 4 Jul', stockIn: 48, stockOut: 66 },
  { week: 'Wk 1 Aug', stockIn: 76, stockOut: 69 },
  { week: 'Wk 2 Aug', stockIn: 38, stockOut: 41 },
]

export const topCustomers = [
  { name: 'Meera Agarwal', value: 928000, orders: 14 },
  { name: 'Priya Das', value: 712000, orders: 9 },
  { name: 'Rahul Sharma', value: 485000, orders: 12 },
  { name: 'Arjun Mehta', value: 342000, orders: 7 },
  { name: 'Ishita Chatterjee', value: 267800, orders: 6 },
]

export const employeeSales = [
  { name: 'Amit Kumar', sales: 501000, target: 800000 },
  { name: 'Rina Dutta', sales: 359500, target: 700000 },
  { name: 'Manoj Yadav', sales: 96000, target: 400000 },
  { name: 'Pooja Singh', sales: 74000, target: 200000 },
]

export const hourlyFootfall = [
  { hour: '10 AM', walkins: 6, billed: 2 },
  { hour: '11 AM', walkins: 11, billed: 4 },
  { hour: '12 PM', walkins: 15, billed: 6 },
  { hour: '1 PM', walkins: 9, billed: 3 },
  { hour: '2 PM', walkins: 7, billed: 2 },
  { hour: '3 PM', walkins: 10, billed: 4 },
  { hour: '4 PM', walkins: 14, billed: 5 },
  { hour: '5 PM', walkins: 19, billed: 8 },
  { hour: '6 PM', walkins: 24, billed: 11 },
  { hour: '7 PM', walkins: 21, billed: 9 },
  { hour: '8 PM', walkins: 12, billed: 5 },
]

export const purityWiseStock = [
  { purity: '24K Gold', grams: 285, value: 1972200 },
  { purity: '22K Gold', grams: 1240, value: 7874000 },
  { purity: '18K Gold', grams: 386, value: 2003340 },
  { purity: '925 Silver', grams: 4820, value: 395240 },
]

export const profitByCategory = [
  { category: 'Gold Jewellery', revenue: 2612000, cost: 2194100, profit: 417900 },
  { category: 'Diamond Jewellery', revenue: 1685000, cost: 1423000, profit: 262000 },
  { category: 'Silver Jewellery', revenue: 359000, cost: 293900, profit: 65100 },
]
