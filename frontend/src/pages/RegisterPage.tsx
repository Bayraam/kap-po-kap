import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RegisterPage() {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState(false)

    const { register } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSubmitting(true)

        const validationErrors = await register(fullName, email, password)
        setSubmitting(false)

        if (validationErrors.length > 0) {
            setErrors(validationErrors)
            return
        }

        navigate('/')
    }

    return (
        <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
            <h1 className="mb-4 text-2xl font-bold text-gray-800">Register</h1>

            {errors.length > 0 && (
                <ul className="mb-4 list-disc space-y-1 rounded bg-red-100 p-3 pl-7 text-sm text-red-700">
                    {errors.map((err, i) => (
                        <li key={i}>{err}</li>
                    ))}
                </ul>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Full name
                    </label>
                    <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        placeholder="Harun Bajramović"
                    />
                </div>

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
                        Password (min. 6 characters)
                    </label>
                    <input
                        type="password"
                        required
                        minLength={6}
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
                    {submitting ? 'Creating account...' : 'Create account'}
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-red-700 hover:underline">
                    Log in
                </Link>
            </p>
        </div>
    )
}

export default RegisterPage