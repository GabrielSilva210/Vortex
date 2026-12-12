import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { STATUSES } from '../../lib/constants'
import Column from './Column'
import { TaskCardContent } from './TaskCard'

export default function Board({ columns, membersById, onOpenTask, onCreateTask, onMoveTask }) {
  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
  )

  const allTasks = Object.values(columns).flat()

  const handleDragStart = ({ active }) => {
    setActiveTask(allTasks.find((task) => task.id === active.id) ?? null)
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null)
    const task = allTasks.find((item) => item.id === active.id)
    if (task && over && task.status !== over.id) onMoveTask(task, over.id)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {STATUSES.map((status) => (
          <Column
            key={status.id}
            status={status}
            tasks={columns[status.id]}
            membersById={membersById}
            onOpenTask={onOpenTask}
            onCreateTask={onCreateTask}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={null}>
        {activeTask && (
          <TaskCardContent
            task={activeTask}
            assignees={(activeTask.assigneeIds ?? []).map((id) => membersById[id]).filter(Boolean)}
            dragging
          />
        )}
      </DragOverlay>
    </DndContext>
  )
}
