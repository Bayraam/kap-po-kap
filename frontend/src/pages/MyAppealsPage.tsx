import { useEffect, useState } from 'react'
import type { Appeal } from '../types/appeal'

function MyAppealsPage() {
    const [appeals, setAppeals] = useState<Appeal[]>([])
    const [error, setError] = useState('')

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
                        <h2 className="text-lg font-semibold">
                            {appeal.blood_type} in {appeal.city}
                        </h2>
                        <p>Hospital: {appeal.hospital}</p>
                        <p>Deadline: {new Date(appeal.deadline).toLocaleDateString('en-GB')}</p>
                        <p>Urgency: {appeal.urgency}</p>
                        <p>Status: <strong>{appeal.status}</strong></p>
                        <p>Donors who responded: {appeal.response_count}</p>
                        {appeal.status === 'approved' && (
                            <button
                                onClick={() => closeAppeal(appeal.id)}
                                className="mt-3 rounded bg-gray-700 px-3 py-1 text-white hover:bg-gray-900"
                            >
                                Close appeal
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppealsPage