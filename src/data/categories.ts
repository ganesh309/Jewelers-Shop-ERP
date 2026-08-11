import type { Category } from '../types/jewellery'

export const initialCategories: Category[] = [
  {
    id: 'CAT-01',
    name: 'Gold Jewellery',
    icon: 'gold',
    subCategories: ['Gold Rings', 'Gold Chains', 'Gold Necklaces', 'Gold Earrings', 'Gold Bangles', 'Gold Bracelets', 'Gold Pendants', 'Gold Coins'],
    productCount: 11,
    sales: 2612000,
    stockValue: 11849540,
    bestSeller: 'Rope Gold Chain',
  },
  {
    id: 'CAT-02',
    name: 'Diamond Jewellery',
    icon: 'diamond',
    subCategories: ['Diamond Rings', 'Diamond Earrings', 'Diamond Necklaces', 'Diamond Bracelets', 'Diamond Pendants'],
    productCount: 6,
    sales: 1685000,
    stockValue: 4834500,
    bestSeller: 'Solitaire Diamond Ring',
  },
  {
    id: 'CAT-03',
    name: 'Silver Jewellery',
    icon: 'silver',
    subCategories: ['Silver Anklets', 'Silver Rings', 'Silver Chains', 'Silver Articles'],
    productCount: 4,
    sales: 359000,
    stockValue: 395240,
    bestSeller: 'Payal Silver Anklet',
  },
]
