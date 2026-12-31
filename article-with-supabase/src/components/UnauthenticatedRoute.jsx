import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function UnauthenticatedRoute({ children }) {
  const { user, isLoading } = useAuth()

  if (isLoading) return <p>Loading...</p>

  if (user) {
    return <Navigate to="/" replace />
  }

  return children
}