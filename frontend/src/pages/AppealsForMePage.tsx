import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Appeal } from '../types/appeal'

type AppealsForMeResponse = {
    hasProfile: boolean
    profile?: {
        blood_type: string
        city: string
    }
    eligibility: {
        allowed: boolean
        remainingDays: number
    } | null
    appeals: Appeal[]
}

function AppealsForMePage() {
    const [data, setData] = useState<AppealsForMeResponse | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function loadMatchingAppeals() {
            try {
                const res = await fetch('http://localhost:3000/api/appeals-for-me', {
                    credentials: 'include',
                })
                if (!res.ok) {
                    throw new Error('Could not load matching appeals.')
                }
                const json: AppealsForMeResponse = await res.json()
                setData(json)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Something went wrong.')
            } finally {
                setLoading(false)
            }
        }

        loadMatchingAppeals()
    }, [])

    if (loading) {
        return <p className="text-gray-600">Loading matching appeals...</p>
    }

    if (error) {
        return <p className="text-red-700">{error}</p>
    }

    if (!data?.hasProfile) {
        return (
            <div className="rounded-lg bg-white p-6 shadow">
                <h1 className="text-2xl font-bold text-gray-800">Appeals for me</h1>
                <p className="mt-2 text-gray-600">
                    You need to set up your donor profile (blood type and city) before we can match you with local blood appeals.
                </p>
                <Link
                    to="/donor-profile"
                    className="mt-4 inline-block rounded bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800"
                >
                    Create donor profile
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Appeals for me</h1>
                <p className="mt-1 text-sm text-gray-600">
                    Showing approved appeals matching <strong>{data.profile?.blood_type}</strong> in{' '}
                    <strong>{data.profile?.city}</strong>
                </p>
            </div>

            {/* Podsjetnik za doniranje */}
            {data.eligibility && (
                <div
                    className={`rounded-lg border p-4 ${data.eligibility.allowed
                            ? 'border-green-300 bg-green-50 text-green-900'
                            : 'border-amber-300 bg-amber-50 text-amber-900'
                        }`}
                >
                    {data.eligibility.allowed ? (
                        <p className="font-semibold">
                            You are eligible to donate now. Select an appeal below to respond and view contact details.
                        </p>
                    ) : (
                        <p className="font-semibold">
                            Reminder: You can donate again in {data.eligibility.remainingDays} days. You can browse matching appeals below, but responses are locked until your waiting period ends.
                        </p>
                    )}
                </div>
            )}

            {data.appeals.length === 0 ? (
                <div className="rounded-lg bg-white p-6 shadow">
                    <p className="text-gray-600">
                        There are currently no active appeals matching your blood type and city.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {data.appeals.map((appeal) => (
                        <div key={appeal.id} className="rounded-lg bg-white p-4 shadow">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-800">
                                        {appeal.blood_type} needed in {appeal.city}
                                    </h2>
                                    <p className="text-sm text-gray-600">Hospital: {appeal.hospital}</p>
                                    <p className="text-sm text-gray-600">
                                        Deadline: {new Date(appeal.deadline).toLocaleDateString('en-GB')}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        Urgency: <strong className="uppercase">{appeal.urgency}</strong>
                                    </p>
                                </div>

                                <Link
                                    to={`/appeals/${appeal.id}`}
                                    className="rounded bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
                                >
                                    View details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AppealsForMePage