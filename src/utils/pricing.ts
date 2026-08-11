export interface PricingInput {
  goldRate: number
  netWeight: number
  makingCharge: number
  stoneCharge: number
  wastagePercent: number
  otherCharges: number
  gstPercent: number
}

export interface PricingBreakdown {
  goldValue: number
  makingCharges: number
  stoneCharges: number
  wastage: number
  otherCharges: number
  subtotal: number
  gst: number
  finalPrice: number
}

export function calculateJewelleryPrice(input: PricingInput): PricingBreakdown {
  const goldValue = input.goldRate * input.netWeight
  const wastage = (goldValue * input.wastagePercent) / 100
  const subtotal = goldValue + input.makingCharge + input.stoneCharge + wastage + input.otherCharges
  const gst = (subtotal * input.gstPercent) / 100
  return {
    goldValue: Math.round(goldValue),
    makingCharges: Math.round(input.makingCharge),
    stoneCharges: Math.round(input.stoneCharge),
    wastage: Math.round(wastage),
    otherCharges: Math.round(input.otherCharges),
    subtotal: Math.round(subtotal),
    gst: Math.round(gst),
    finalPrice: Math.round(subtotal + gst),
  }
}
