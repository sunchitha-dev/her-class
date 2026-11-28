import { useStore } from '../../lib/store'

export function Toasts() {
  const { toasts } = useStore()
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex flex-col gap-2 pointer-events-none" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="px-5 py-3 rounded-full bg-[var(--ink)] text-[var(--paper)] text-sm shadow-lg pointer-events-auto">
          {t.msg}
        </div>
      ))}
    </div>
  )
}
