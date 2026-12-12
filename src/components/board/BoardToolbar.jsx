import { UserPlus } from 'lucide-react'
import { PRIORITY_FILTERS, SORT_OPTIONS } from '../../lib/constants'
import { AvatarStack } from '../ui/Avatar'
import SelectMenu from '../ui/SelectMenu'
import ProjectSwitcher from '../project/ProjectSwitcher'

export default function BoardToolbar({
  projects,
  project,
  members,
  filters,
  onFiltersChange,
  onSelectProject,
  onCreateProject,
  onOpenMembers,
}) {
  return (
    <div className="mb-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold tracking-tight">Quadro de tarefas</h1>
        <ProjectSwitcher
          projects={projects}
          current={project}
          onSelect={onSelectProject}
          onCreate={onCreateProject}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onOpenMembers}
          aria-label="Gerenciar membros do projeto"
          className="mr-2 flex h-11 items-center gap-2.5 rounded-lg px-1"
        >
          <AvatarStack users={members} max={4} size={26} ring="ring-base" />
          <span className="grid size-[26px] place-items-center rounded-full border border-dashed border-line-strong text-muted transition-colors hover:border-accent hover:text-accent">
            <UserPlus size={13} aria-hidden />
          </span>
        </button>

        <SelectMenu
          label="Prioridade"
          value={filters.priority}
          options={PRIORITY_FILTERS}
          onChange={(priority) => onFiltersChange({ ...filters, priority })}
        />
        <SelectMenu
          label="Ordenar"
          value={filters.sort}
          options={SORT_OPTIONS}
          onChange={(sort) => onFiltersChange({ ...filters, sort })}
        />
      </div>
    </div>
  )
}
