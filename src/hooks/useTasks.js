import { useEffect, useState } from 'react'
import { subscribeTasks } from '../services/tasks'

export function useTasks(projectId) {
  const [state, setState] = useState({ projectId: null, tasks: [], error: null })

  useEffect(() => {
    if (!projectId) return undefined

    return subscribeTasks(
      projectId,
      (tasks) => setState({ projectId, tasks, error: null }),
      (error) => setState({ projectId, tasks: [], error }),
    )
  }, [projectId])

  const ready = state.projectId === projectId
  return {
    tasks: ready ? state.tasks : [],
    error: ready ? state.error : null,
    loading: Boolean(projectId) && !ready,
  }
}
