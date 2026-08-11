import { type ReactNode, useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  wide?: boolean
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-charcoal/30 backdrop-blur-[2px] animate-fade-in" onClick={onClose} />
      <div className={`relative neo-card w-full ${wide ? 'max-w-4xl' : 'max-w-lg'} max-h-[90vh] overflow-y-auto animate-scale-in`}>
        <div className="sticky top-0 bg-ivory-50 rounded-t-2xl flex items-center justify-between px-6 py-4 border-b border-ivory-200 z-10">
          <h2 className="font-display text-lg font-semibold text-charcoal">{title}</h2>
          <button onClick={onClose} className="neo-btn-ghost !p-2 !rounded-lg" aria-label="Close">
            <X size={17} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  width = 'max-w-xl',
}: {
  open: boolean
  onClose: () => void
  title: ReactNode
  children: ReactNode
  width?: string
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-charcoal/30 backdrop-blur-[2px] animate-fade-in" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full ${width} bg-ivory-50 shadow-neo-lg animate-slide-in-right flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-ivory-200 shrink-0">
          <div className="font-display text-lg font-semibold text-charcoal">{title}</div>
          <button onClick={onClose} className="neo-btn-ghost !p-2 !rounded-lg" aria-label="Close">
            <X size={17} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  )
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-charcoal-light">{message}</p>
      <div className="flex justify-end gap-2 mt-6">
        <button className="neo-btn-ghost" onClick={onClose}>Cancel</button>
        <button className="neo-btn-primary" onClick={() => { onConfirm(); onClose() }}>{confirmLabel}</button>
      </div>
    </Modal>
  )
}
