import { Check, ChevronDown, Plus } from 'lucide-react'
import Popover, { MenuItem } from '../ui/Popover'

export default function ProjectSwitcher({ projects, current, onSelect, onCreate }) {
  return (
    <Popover
      renderTrigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Trocar de projeto"
          className="flex h-7 max-w-[200px] items-center gap-1.5 rounded-md border border-line px-2.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          <span className="truncate">{current.name}</span>
          <ChevronDown size={14} className="shrink-0" aria-hidden />
        </button>
      )}
    >
      {({ close }) => (
        <>
          {projects.map((project) => (
            <MenuItem
              key={project.id}
              onClick={() => {
                onSelect(project.id)
                close()
              }}
            >
              <span className="truncate">{project.name}</span>
              {project.id === current.id && <Check size={14} className="shrink-0 text-accent" aria-hidden />}
            </MenuItem>
          ))}
          <div className="my-1 border-t border-line" />
          <MenuItem
            className="justify-start gap-2.5 text-muted hover:text-ink"
            onClick={() => {
              close()
              onCreate()
            }}
          >
            <Plus size={14} aria-hidden />
            Novo projeto
          </MenuItem>
        </>
      )}
    </Popover>
  )
}
