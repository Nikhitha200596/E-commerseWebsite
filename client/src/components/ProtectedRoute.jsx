import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../state/auth.jsx'

export default function ProtectedRoute({ children, role }){
  const { user } = useAuth()
  const loc = useLocation()
  if(!user) return <Navigate to="/login" replace state={{ from: loc }} />
  if(role && user.role !== role) return <Navigate to="/" replace />
  return children
}
