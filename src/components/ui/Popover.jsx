import { useCallback, useEffect, useRef, useState } from 'react'

export default function Popover({ renderTrigger, children, align = 'left' }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) close()
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, close])

  return (
    <div ref={containerRef} className="relative">
      {renderTrigger({ open, toggle: () => setOpen((value) => !value) })}
      {open && (
        <div
          role="menu"
          className={`absolute top-full z-30 mt-2 min-w-[180px] rounded-xl border border-line bg-surface p-1 shadow-xl shadow-black/40 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {children({ close })}
        </div>
      )}
    </div>
  )
}

export function MenuItem({ className = '', children, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      className={`flex w-full items-center justify-between gap-6 rounded-md px-3 py-2 text-left text-[13px] transition-colors hover:bg-raised ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
