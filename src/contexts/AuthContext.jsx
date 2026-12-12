import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { ensureUserProfile, subscribeProfile } from '../services/users'

const AuthContext = createContext(null)

const fallbackProfile = (user) => ({
  uid: user.uid,
  name: user.displayName || user.email.split('@')[0],
  email: user.email,
})

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, profile: null, loading: true })

  useEffect(() => {
    let stopProfile = () => {}
    let sequence = 0

    const stopAuth = onAuthStateChanged(auth, async (user) => {
      const current = ++sequence
      stopProfile()

      if (!user) {
        setState({ user: null, profile: null, loading: false })
        return
      }

      try {
        await ensureUserProfile(user)
      } catch (error) {
        console.error(error)
      }
      if (current !== sequence) return

      stopProfile = subscribeProfile(
        user.uid,
        (profile) => setState({ user, profile: profile ?? fallbackProfile(user), loading: false }),
        () => setState({ user, profile: fallbackProfile(user), loading: false }),
      )
    })

    return () => {
      sequence++
      stopAuth()
      stopProfile()
    }
  }, [])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth precisa estar dentro de AuthProvider')
  return context
}
