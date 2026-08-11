import type { MetalRate } from '../types/jewellery'

export const initialMetalRates: MetalRate[] = [
  {
    metal: 'Gold',
    purity: '24K',
    rate: 6920,
    previousRate: 6850,
    unit: '/g',
    history: [
      { date: '05 Aug', rate: 6780 },
      { date: '06 Aug', rate: 6810 },
      { date: '07 Aug', rate: 6795 },
      { date: '08 Aug', rate: 6840 },
      { date: '09 Aug', rate: 6870 },
      { date: '10 Aug', rate: 6850 },
      { date: '11 Aug', rate: 6920 },
    ],
  },
  {
    metal: 'Gold',
    purity: '22K',
    rate: 6350,
    previousRate: 6290,
    unit: '/g',
    history: [
      { date: '05 Aug', rate: 6230 },
      { date: '06 Aug', rate: 6255 },
      { date: '07 Aug', rate: 6240 },
      { date: '08 Aug', rate: 6280 },
      { date: '09 Aug', rate: 6300 },
      { date: '10 Aug', rate: 6290 },
      { date: '11 Aug', rate: 6350 },
    ],
  },
  {
    metal: 'Gold',
    purity: '18K',
    rate: 5190,
    previousRate: 5150,
    unit: '/g',
    history: [
      { date: '05 Aug', rate: 5090 },
      { date: '06 Aug', rate: 5110 },
      { date: '07 Aug', rate: 5100 },
      { date: '08 Aug', rate: 5135 },
      { date: '09 Aug', rate: 5160 },
      { date: '10 Aug', rate: 5150 },
      { date: '11 Aug', rate: 5190 },
    ],
  },
  {
    metal: 'Silver',
    purity: '999',
    rate: 82,
    previousRate: 83,
    unit: '/g',
    history: [
      { date: '05 Aug', rate: 80 },
      { date: '06 Aug', rate: 81 },
      { date: '07 Aug', rate: 82 },
      { date: '08 Aug', rate: 84 },
      { date: '09 Aug', rate: 83 },
      { date: '10 Aug', rate: 83 },
      { date: '11 Aug', rate: 82 },
    ],
  },
]

export const RATES_LAST_UPDATED = '2026-08-11T10:32:00'
