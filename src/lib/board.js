import { PRIORITIES, STATUSES } from './constants'

const priorityLevel = (task) => PRIORITIES[task.priority]?.level ?? 0

const comparators = {
  dueDate(a, b) {
    if (a.dueDate && b.dueDate && a.dueDate !== b.dueDate) return a.dueDate < b.dueDate ? -1 : 1
    if (a.dueDate && !b.dueDate) return -1
    if (!a.dueDate && b.dueDate) return 1
    return b.number - a.number
  },
  priority(a, b) {
    return priorityLevel(b) - priorityLevel(a) || comparators.dueDate(a, b)
  },
  recent(a, b) {
    return b.number - a.number
  },
}

export function groupTasks(tasks, { query, priority, sort }) {
  const term = query.trim().toLowerCase()

  const visible = tasks.filter((task) => {
    if (priority !== 'all' && task.priority !== priority) return false
    if (!term) return true
    return [task.code, task.title, task.description].some((text) => text?.toLowerCase().includes(term))
  })

  const sorted = visible.sort(comparators[sort])
  return Object.fromEntries(
    STATUSES.map(({ id }) => [id, sorted.filter((task) => task.status === id)]),
  )
}

export function readLastProject(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function saveLastProject(key, id) {
  try {
    localStorage.setItem(key, id)
  } catch {
    // armazenamento indisponível: a escolha só não é lembrada
  }
}
