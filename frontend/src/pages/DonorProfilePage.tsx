import { useEffect, useState } from 'react'

type DonorProfile = {
    user_id: number
    blood_type: string
    city: string
    last_donation_date: string | null
    allowed: boolean
    remainingDays: number
}

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

function DonorProfilePage() {
    const [bloodType, setBloodType] = useState('A+')
    const [city, setCity] = useState('')
    const [lastDonationDate, setLastDonationDate] = useState('')
    const [profile, setProfile] = useState<DonorProfile | null>(null)

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState<string[]>([])
    const [successMessage, setSuccessMessage] = useState('')

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch('http://localhost:3000/api/donor-profile', {
                    credentials: 'include',
                })
                if (!res.ok) throw new Error('Could not load donor profile.')

                const data: DonorProfile | null = await res.json()
                if (data) {
                    setProfile(data)
                    setBloodType(data.blood_type)
                    setCity(data.city)
                    // MySQL DATE ponekad vrati ISO timestamp (npr. 2026-10-01T00:00:00.000Z),
                    // a HTML <input type="date"> traži tačno format YYYY-MM-DD:
                    setLastDonationDate(
                        data.last_donation_date ? data.last_donation_date.slice(0, 10) : ''
                    )
                }
            } catch (err) {
                setErrors([err instanceof Error ? err.message : 'Something went wrong.'])
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSuccessMessage('')
        setSaving(true)

        try {
            const res = await fetch('http://localhost:3000/api/donor-profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    blood_type: bloodType,
                    city,
                    last_donation_date: lastDonationDate || null,
                }),
            })

            const data = await res.json()
            if (!res.ok) {
                setErrors(data.errors || ['Could not save profile.'])
                return
            }

            setProfile(data.profile)
            setSuccessMessage(data.message)
        } catch {
            setErrors(['Could not reach the server.'])
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <p className="text-gray-600">Loading donor profile...</p>
    }

    return (
        <div className="mx-auto max-w-lg space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Donor Profile</h1>

            {/* Karton sa statusom podobnosti za doniranje (Figure 7 & Figure 8) */}
            {profile && (
                <div
                    className={`rounded-lg border p-4 ${profile.allowed
                            ? 'border-green-300 bg-green-50 text-green-900'
                            : 'border-amber-300 bg-amber-50 text-amber-900'
                        }`}
                >
                    <p className="font-semibold">
                        {profile.allowed
                            ? 'You are currently eligible to donate blood.'
                            : `Waiting period active: you can donate again in ${profile.remainingDays} days.`}
                    </p>
                    <p className="mt-1 text-sm">
                        Blood type: <strong>{profile.blood_type}</strong> · City:{' '}
                        <strong>{profile.city}</strong>
                    </p>
                </div>
            )}

            <div className="rounded-lg bg-white p-6 shadow">
                {errors.length > 0 && (
                    <ul className="mb-4 list-disc space-y-1 rounded bg-red-100 p-3 pl-7 text-sm text-red-700">
                        {errors.map((err, i) => (
                            <li key={i}>{err}</li>
                        ))}
                    </ul>
                )}

                {successMessage && (
                    <div className="mb-4 rounded bg-green-100 p-3 text-sm text-green-800">
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Blood type
                        </label>
                        <select
                            value={bloodType}
                            onChange={(e) => setBloodType(e.target.value)}
                            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        >
                            {BLOOD_TYPES.map((bt) => (
                                <option key={bt} value={bt}>
                                    {bt}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            City
                        </label>
                        <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. Travnik"
                            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Last donation date (leave empty if you have never donated)
                        </label>
                        <input
                            type="date"
                            value={lastDonationDate}
                            onChange={(e) => setLastDonationDate(e.target.value)}
                            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full rounded bg-red-700 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save donor profile'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default DonorProfilePage