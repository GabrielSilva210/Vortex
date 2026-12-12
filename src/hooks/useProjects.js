import { useEffect, useState } from 'react'
import { subscribeProjects } from '../services/projects'

export function useProjects(uid) {
  const [state, setState] = useState({ projects: [], loading: true, error: null })

  useEffect(
    () =>
      subscribeProjects(
        uid,
        (projects) => setState({ projects, loading: false, error: null }),
        (error) => setState({ projects: [], loading: false, error }),
      ),
    [uid],
  )

  return state
}
