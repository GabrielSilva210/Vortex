import { useEffect, useState } from 'react'
import { subscribeAttachments } from '../services/attachments'

export function useAttachments(projectId, taskId) {
  const [state, setState] = useState({ taskId: null, items: [] })

  useEffect(() => {
    if (!taskId) return undefined
    return subscribeAttachments(projectId, taskId, (items) => setState({ taskId, items }))
  }, [projectId, taskId])

  return state.taskId === taskId ? state.items : []
}
