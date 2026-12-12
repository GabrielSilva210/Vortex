import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Splash from '../components/ui/Splash'

export function PrivateRoute() {
  const { user, loading } = useAuth()

  if (loading) return <Splash />
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export function GuestRoute() {
  const { user, loading } = useAuth()

  if (loading) return <Splash />
  return user ? <Navigate to="/" replace /> : <Outlet />
}
