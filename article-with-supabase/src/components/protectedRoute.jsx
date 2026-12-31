import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children, redirectTo = '/signin' }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <p>Loading...</p>

  if (!user) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />
  }

  return children
}