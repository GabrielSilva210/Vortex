const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function formatDueDate(value) {
  if (!value) return ''
  const [, month, day] = value.split('-')
  return `${day} ${MONTHS[Number(month) - 1]}`
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`
}

export function initialOf(name) {
  return (name?.trim()[0] ?? '?').toUpperCase()
}
