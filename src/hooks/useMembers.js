import { useEffect, useMemo, useState } from 'react'
import { subscribeUsers } from '../services/users'

export function useMembers(memberIds = []) {
  const key = memberIds.join(',')
  const [users, setUsers] = useState([])

  useEffect(() => subscribeUsers(key ? key.split(',') : [], setUsers), [key])

  return useMemo(() => {
    const byId = Object.fromEntries(users.map((user) => [user.uid, user]))
    const members = (key ? key.split(',') : []).map(
      (uid) => byId[uid] ?? { uid, name: 'Usuário', email: '' },
    )
    return { members, byId }
  }, [key, users])
}
