import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { User } from '../types/user'

type AuthContextValue = {
    user: User | null
    loading: boolean
    login: (email: string, password: string) => Promise<string | null>
    register: (full_name: string, email: string, password: string) => Promise<string[]>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
    user: null,
    loading: true,
    login: async () => null,
    register: async () => [],
    logout: async () => { },
})

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    async function refreshUser() {
        try {
            const response = await fetch('http://localhost:3000/api/me', {
                credentials: 'include',
            })
            setUser(await response.json())
        } catch {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        refreshUser()
    }, [])

    async function login(email: string, password: string) {
        try {
            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ email, password }),
            })
            const data = await response.json()
            if (!response.ok) {
                return data.error || 'Could not log in.'
            }
            setUser(data)
            return null
        } catch {
            return 'Could not reach the server.'
        }
    }

    async function register(full_name: string, email: string, password: string) {
        try {
            const response = await fetch('http://localhost:3000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ full_name, email, password }),
            })
            const data = await response.json()
            if (!response.ok) {
                return data.errors || ['Could not register.']
            }
            await refreshUser()
            return []
        } catch {
            return ['Could not reach the server.']
        }
    }

    async function logout() {
        await fetch('http://localhost:3000/api/logout', {
            method: 'POST',
            credentials: 'include',
        })
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}