import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Appeal } from '../types/appeal'

type DonorResponse = {
    full_name: string
    blood_type: string
    city: string
    created_at: string
}

function MyAppealsPage() {
    const [appeals, setAppeals] = useState<Appeal[]>([])
    const [error, setError] = useState('')
    const [openAppealId, setOpenAppealId] = useState<number | null>(null)
    const [responsesByAppeal, setResponsesByAppeal] = useState<Record<number, DonorResponse[]>>({})
    const [loadingResponses, setLoadingResponses] = useState(false)

    async function loadAppeals() {
        try {
            const response = await fetch('http://localhost:3000/api/my-appeals', {
                credentials: 'include',
            })
            if (!response.ok) {
                throw new Error('Could not load appeals.')
            }
            const data: Appeal[] = await response.json()
            setAppeals(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    useEffect(() => {
        loadAppeals()
    }, [])

    async function closeAppeal(id: number) {
        try {
            const response = await fetch(`http://localhost:3000/api/appeals/${id}/close`, {
                method: 'POST',
                credentials: 'include',
            })
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Could not close appeal.')
            }
            await loadAppeals()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    async function toggleResponses(appealId: number) {
        if (openAppealId === appealId) {
            setOpenAppealId(null)
            return
        }

        setOpenAppealId(appealId)
        if (responsesByAppeal[appealId]) {
            return
        }

        setLoadingResponses(true)
        try {
            const response = await fetch(`http://localhost:3000/api/appeals/${appealId}/responses`, {
                credentials: 'include',
            })
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Could not load donor responses.')
            }
            const data: DonorResponse[] = await response.json()
            setResponsesByAppeal((prev) => ({ ...prev, [appealId]: data }))
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        } finally {
            setLoadingResponses(false)
        }
    }

    return (
        <div>
            <h1 className="text-3xl font-bold">My appeals</h1>
            {error && <p className="mt-4 text-red-700">{error}</p>}
            {!error && appeals.length === 0 && (
                <p className="mt-4">You have not created any appeals yet.</p>
            )}
            <div className="mt-4 space-y-3">
                {appeals.map((appeal) => (
                    <div key={appeal.id} className="rounded-lg bg-white p-4 shadow">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    <Link to={`/appeals/${appeal.id}`} className="text-red-700 hover:underline">
                                        {appeal.blood_type} in {appeal.city}
                                    </Link>
                                </h2>
                                <p>Hospital: {appeal.hospital}</p>
                                <p>Deadline: {new Date(appeal.deadline).toLocaleDateString('en-GB')}</p>
                                <p>Urgency: {appeal.urgency}</p>
                                <p>
                                    Status: <strong>{appeal.status}</strong>
                                </p>
                                <p>Donors who responded: {appeal.response_count}</p>
                            </div>

                            <div className="flex flex-col gap-2">
                                {appeal.response_count > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => toggleResponses(appeal.id)}
                                        className="rounded bg-red-700 px-3 py-1 text-sm font-medium text-white hover:bg-red-800"
                                    >
                                        {openAppealId === appeal.id ? 'Hide donors' : 'View donors'}
                                    </button>
                                )}

                                {appeal.status === 'approved' && (
                                    <button
                                        type="button"
                                        onClick={() => closeAppeal(appeal.id)}
                                        className="rounded bg-gray-700 px-3 py-1 text-sm text-white hover:bg-gray-900"
                                    >
                                        Close appeal
                                    </button>
                                )}
                            </div>
                        </div>

                        {openAppealId === appeal.id && (
                            <div className="mt-4 border-t pt-3">
                                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                                    Responded donors:
                                </h3>
                                {loadingResponses && !responsesByAppeal[appeal.id] ? (
                                    <p className="text-sm text-gray-500">Loading donors...</p>
                                ) : (
                                    <ul className="space-y-2">
                                        {(responsesByAppeal[appeal.id] || []).map((donor, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-center justify-between rounded bg-gray-50 px-3 py-2 text-sm"
                                            >
                                                <span>
                                                    <strong>{donor.full_name}</strong> ({donor.blood_type}, {donor.city})
                                                </span>
                                                <span className="text-gray-500">
                                                    {new Date(donor.created_at).toLocaleDateString('en-GB')}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppealsPage