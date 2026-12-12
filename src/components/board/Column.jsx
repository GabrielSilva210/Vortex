import { Plus } from 'lucide-react'
import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'

export default function Column({ status, tasks, membersById, onOpenTask, onCreateTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: status.id })

  const assigneesOf = (task) =>
    (task.assigneeIds ?? []).map((id) => membersById[id]).filter(Boolean)

  return (
    <section className="flex min-w-0 flex-col" aria-label={status.label}>
      <header className="flex items-center justify-between border-b border-line pb-3">
        <h2 className="flex items-baseline gap-2 text-[13px] font-semibold">
          {status.label}
          <span className="font-normal text-muted">{tasks.length}</span>
        </h2>
        <button
          type="button"
          onClick={() => onCreateTask(status.id)}
          aria-label={`Nova tarefa em ${status.label}`}
          className="-mr-1.5 -my-1 grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink"
        >
          <Plus size={16} />
        </button>
      </header>

      <div
        ref={setNodeRef}
        className={`mt-4 min-h-[240px] flex-1 rounded-xl transition-colors ${
          isOver ? 'bg-accent/5 ring-1 ring-accent/30' : ''
        }`}
      >
        <div className="flex flex-col gap-[9px]">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} assignees={assigneesOf(task)} onOpen={onOpenTask} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => onCreateTask(status.id)}
          className="mt-3 flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13px] text-muted transition-colors hover:text-ink"
        >
          <Plus size={15} aria-hidden />
          Nova tarefa
        </button>
      </div>
    </section>
  )
}
