export const STATUSES = [
  { id: 'open', label: 'Em aberto' },
  { id: 'in_progress', label: 'Em andamento' },
  { id: 'done', label: 'Concluídos' },
]

export const PRIORITIES = {
  urgent: { label: 'Urgente', level: 4, color: '#ef5b5b' },
  high: { label: 'Alta', level: 3, color: '#f59e3d' },
  medium: { label: 'Média', level: 2, color: '#4f8cff' },
  low: { label: 'Baixa', level: 1, color: '#74747e' },
}

export const PRIORITY_FILTERS = [
  { id: 'all', label: 'Todas' },
  ...Object.entries(PRIORITIES).map(([id, { label }]) => ({ id, label })),
]

export const SORT_OPTIONS = [
  { id: 'dueDate', label: 'Prazo' },
  { id: 'priority', label: 'Prioridade' },
  { id: 'recent', label: 'Recentes' },
]

export const MAX_ATTACHMENT_BYTES = 700 * 1024
export const ATTACHMENT_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'application/pdf']

export const LAST_PROJECT_KEY = 'vortex:last-project'
