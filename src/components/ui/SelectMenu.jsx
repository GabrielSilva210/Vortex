import { Check, ChevronDown } from 'lucide-react'
import Popover, { MenuItem } from './Popover'

export default function SelectMenu({ label, value, options, onChange }) {
  const current = options.find((option) => option.id === value)

  return (
    <Popover
      align="right"
      renderTrigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-haspopup="menu"
          aria-expanded={open}
          className="flex h-11 items-center gap-2.5 rounded-lg border border-line px-3 text-[13px] font-medium transition-colors hover:border-line-strong"
        >
          <span>
            {label}: {current?.label}
          </span>
          <ChevronDown size={16} className="text-muted" aria-hidden />
        </button>
      )}
    >
      {({ close }) =>
        options.map((option) => (
          <MenuItem
            key={option.id}
            onClick={() => {
              onChange(option.id)
              close()
            }}
          >
            {option.label}
            {option.id === value && <Check size={14} className="text-accent" aria-hidden />}
          </MenuItem>
        ))
      }
    </Popover>
  )
}
