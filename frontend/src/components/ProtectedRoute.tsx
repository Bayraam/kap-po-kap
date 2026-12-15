import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

type ProtectedRouteProps = {
    children: ReactNode
    requireAdmin?: boolean
}

function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
    const { user, loading } = useAuth()

    if (loading) {
        return <p className="text-gray-600">Loading...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (requireAdmin && user.role !== 'admin') {
        return <Navigate to="/" replace />
    }

    return <>{children}</>
}

export default ProtectedRoute