export function formatINR(amount: number, options?: { compact?: boolean; decimals?: number }): string {
  if (options?.compact) {
    if (Math.abs(amount) >= 1_00_00_000) return `₹${(amount / 1_00_00_000).toFixed(2)} Cr`
    if (Math.abs(amount) >= 1_00_000) return `₹${(amount / 1_00_000).toFixed(1)}L`
    if (Math.abs(amount) >= 1_000) return `₹${(amount / 1_000).toFixed(1)}K`
  }
  return `₹${amount.toLocaleString('en-IN', {
    maximumFractionDigits: options?.decimals ?? 0,
    minimumFractionDigits: options?.decimals ?? 0,
  })}`
}

export function formatWeight(grams: number, unit: 'g' | 'ct' = 'g'): string {
  return `${grams.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}${unit}`
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  return `${formatDate(iso)} — ${d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })}`
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return formatDate(iso)
}

let idCounter = 1000
export function genId(prefix: string): string {
  idCounter += 1
  return `${prefix}-${idCounter}`
}
