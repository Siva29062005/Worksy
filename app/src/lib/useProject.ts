import { useEffect, useState } from 'react'
import { useAuth } from '../auth/context'
import type { DemoProject } from '../data/demo'
import { api } from './api'

export function useProject(id: string | undefined) {
  const { user } = useAuth()
  const [project, setProject] = useState<DemoProject | null>(null)
  const [error, setError] = useState('')
  const [tick, setTick] = useState(0)

  useEffect(() => {
    api<{ project: DemoProject }>(`/projects/${id}`)
      .then((r) => { setProject(r.project); setError('') })
      .catch((e: Error) => setError(e.message))
  }, [id, user?.id, tick])

  return { project, error, reload: () => setTick((t) => t + 1) }
}
