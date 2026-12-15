import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setSubmitting(true)

        const err = await login(email, password)
        setSubmitting(false)

        if (err) {
            setError(err)
            return
        }

        navigate('/')
    }

    return (
        <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
            <h1 className="mb-4 text-2xl font-bold text-gray-800">Log in</h1>

            {error && (
                <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        placeholder="••••••••"
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded bg-red-700 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-50"
                >
                    {submitting ? 'Logging in...' : 'Log in'}
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="font-medium text-red-700 hover:underline">
                    Register
                </Link>
            </p>
        </div>
    )
}

export default LoginPage