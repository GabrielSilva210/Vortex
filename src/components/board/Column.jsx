import { Plus } from 'lucide-react'
import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'

const STATUS_COLORS = {
  open: 'bg-zinc-400',
  in_progress: 'bg-blue-500',
  done: 'bg-emerald-500',
}

export default function Column({
  status,
  tasks,
  membersById,
  onOpenTask,
  onCreateTask,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: status.id,
  })

  const assigneesOf = (task) =>
    (task.assigneeIds ?? [])
      .map((id) => membersById[id])
      .filter(Boolean)

  return (
    <section
      className="flex min-w-0 flex-col rounded-xl border border-line bg-raised/50 p-3"
      aria-label={status.label}
    >
      <header className="flex items-center justify-between px-1 pb-3">
        <h2 className="flex items-center gap-2 text-[13px] font-semibold text-ink">

          <span
            className={`size-2 rounded-full ${
              STATUS_COLORS[status.id] ?? 'bg-zinc-400'
            }`}
          />

          {status.label}

          <span className="rounded-md bg-raised px-1.5 py-0.5 text-xs font-medium text-muted">
            {tasks.length}
          </span>
        </h2>

        <button
          type="button"
          onClick={() => onCreateTask(status.id)}
          aria-label={`Nova tarefa em ${status.label}`}
          className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <Plus size={16} />
        </button>
      </header>

      <div
        ref={setNodeRef}
        className={`min-h-[280px] flex-1 rounded-lg transition-colors duration-200 ${
          isOver
            ? 'bg-accent/10 ring-1 ring-accent/40'
            : ''
        }`}
      >
        <div className="flex flex-col gap-2.5">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              assignees={assigneesOf(task)}
              onOpen={onOpenTask}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => onCreateTask(status.id)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-transparent px-3 py-2.5 text-[13px] text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
        >
          <Plus size={15} aria-hidden />
          Nova tarefa
        </button>
      </div>
    </section>
  )
}