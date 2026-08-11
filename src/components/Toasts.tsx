import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useErp } from '../store/ErpContext'

export function Toasts() {
  const { toasts, dismissToast } = useErp()
  if (toasts.length === 0) return null
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="neo-card !shadow-neo-lg px-4 py-3 flex items-center gap-3 animate-slide-in-right pointer-events-auto"
        >
          {t.type === 'success' && <CheckCircle2 size={19} className="text-emerald-600 shrink-0" />}
          {t.type === 'error' && <AlertCircle size={19} className="text-red-600 shrink-0" />}
          {t.type === 'info' && <Info size={19} className="text-sky-600 shrink-0" />}
          <p className="text-sm font-medium text-charcoal flex-1">{t.message}</p>
          <button onClick={() => dismissToast(t.id)} className="text-charcoal-muted hover:text-charcoal shrink-0">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
