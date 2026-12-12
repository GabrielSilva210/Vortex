import { Calendar, CircleCheck, Paperclip } from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'
import { AvatarStack } from '../ui/Avatar'
import { formatDueDate } from '../../lib/format'
import PriorityBadge from './priorityBadge'

export function TaskCardContent({
  task,
  assignees = [],
  dragging = false,
}) {
  const done = task.status === 'done'

  const hasFooter =
    done ||
    task.dueDate ||
    task.attachmentCount > 0 ||
    assignees.length > 0

  return (
    <article
      className={`rounded-xl border bg-surface p-4 text-left transition-all duration-200 ${
        dragging
          ? 'rotate-1 cursor-grabbing border-accent shadow-xl shadow-black/20'
          : 'cursor-grab border-line shadow-sm shadow-black/5 hover:border-line-strong hover:shadow-md'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-[11px] font-medium ${
            done ? 'text-subtle' : 'text-muted'
          }`}
        >
          {task.code}
        </span>

        <PriorityBadge
          priority={task.priority}
          muted={done}
        />
      </div>

      <h3
        className={`mt-2 text-sm font-semibold leading-5 ${
          done ? 'text-muted' : 'text-ink'
        }`}
      >
        {task.title}
      </h3>

      {task.description && (
        <p
          className={`mt-2 line-clamp-2 text-[13px] leading-[19px] ${
            done ? 'text-subtle' : 'text-muted'
          }`}
        >
          {task.description}
        </p>
      )}

      {hasFooter && (
        <div className="mt-4 flex items-center gap-3 text-xs text-muted">

          {done ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-success">
              <CircleCheck size={14} aria-hidden />
              Concluída
            </span>
          ) : (
            task.dueDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} aria-hidden />
                {formatDueDate(task.dueDate)}
              </span>
            )
          )}

          {task.attachmentCount > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Paperclip size={13} aria-hidden />
              {task.attachmentCount}
            </span>
          )}

          {assignees.length > 0 && (
            <AvatarStack
              users={assignees}
              className="ml-auto"
            />
          )}
        </div>
      )}
    </article>
  )
}

export default function TaskCard({
  task,
  assignees,
  onOpen,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    isDragging,
  } = useDraggable({
    id: task.id,
  })

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task.id)}
      onKeyDown={(event) =>
        event.key === 'Enter' && onOpen(task.id)
      }
      className={`touch-manipulation rounded-xl ${
        isDragging ? 'opacity-40' : ''
      }`}
    >
      <TaskCardContent
        task={task}
        assignees={assignees}
      />
    </div>
  )
}