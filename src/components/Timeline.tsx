import type { ReactNode } from 'react'

export function Timeline({ items }: { items: { title: string; date: string; note?: string; icon?: ReactNode; tone?: 'gold' | 'green' | 'blue' | 'red' }[] }) {
  const tones = { gold: 'bg-gold-400', green: 'bg-emerald-400', blue: 'bg-sky-400', red: 'bg-red-400' }
  return (
    <div className="relative pl-6">
      <div className="absolute left-[7px] top-1 bottom-1 w-px bg-ivory-300" />
      <div className="space-y-5">
        {items.map((item, i) => (
          <div key={i} className="relative">
            <div className={`absolute -left-6 top-1 w-[15px] h-[15px] rounded-full border-[3px] border-ivory-50 shadow-neo-sm ${tones[item.tone ?? 'gold']}`} />
            <p className="text-sm font-semibold text-charcoal">{item.title}</p>
            <p className="text-[11px] text-charcoal-muted mt-0.5">{item.date}</p>
            {item.note && <p className="text-xs text-charcoal-light mt-1">{item.note}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
