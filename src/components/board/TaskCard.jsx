import { Calendar, CircleCheck, Paperclip } from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'
import { AvatarStack } from '../ui/Avatar'
import { formatDueDate } from '../../lib/format'
import PriorityBadge from './priorityBadge'

export function TaskCardContent({ task, assignees, dragging = false }) {
  const done = task.status === 'done'
  const hasFooter = done || task.dueDate || task.attachmentCount > 0 || assignees.length > 0

  return (
    <article
      className={`rounded-[10px] border bg-surface px-3.5 py-[15px] text-left transition-colors ${
        dragging
          ? 'rotate-1 cursor-grabbing border-line-strong shadow-2xl shadow-black/60'
          : 'cursor-grab border-line hover:border-line-strong'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`text-xs ${done ? 'text-subtle' : 'text-muted'}`}>{task.code}</span>
        <PriorityBadge priority={task.priority} muted={done} />
      </div>

      <h3 className={`mt-1.5 text-sm font-semibold leading-5 ${done ? 'text-muted' : 'text-ink'}`}>
        {task.title}
      </h3>

      {task.description && (
        <p className={`mt-2 line-clamp-2 text-[13px] leading-[18px] ${done ? 'text-subtle' : 'text-muted'}`}>
          {task.description}
        </p>
      )}

      {hasFooter && (
        <div className="mt-3 flex items-center gap-4 text-xs text-muted">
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

          {assignees.length > 0 && <AvatarStack users={assignees} className="-my-1 ml-auto" />}
        </div>
      )}
    </article>
  )
}

export default function TaskCard({ task, assignees, onOpen }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: task.id })

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task.id)}
      onKeyDown={(event) => event.key === 'Enter' && onOpen(task.id)}
      className={`touch-manipulation rounded-[10px] ${isDragging ? 'opacity-40' : ''}`}
    >
      <TaskCardContent task={task} assignees={assignees} />
    </div>
  )
}
