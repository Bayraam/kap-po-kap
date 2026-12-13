import { useEffect, useState } from 'react'
import type { AdminAppeal } from '../types/adminAppeal'

function AdminPage() {
    const [appeals, setAppeals] = useState<AdminAppeal[]>([])
    const [error, setError] = useState('')

    async function loadAppeals() {
        try {
            const response = await fetch('http://localhost:3000/api/admin/appeals', {
                credentials: 'include',
            })
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Could not load appeals.')
            }
            const data: AdminAppeal[] = await response.json()
            setAppeals(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    async function decide(id: number, action: 'approve' | 'reject') {
        try {
            const response = await fetch(`http://localhost:3000/api/admin/appeals/${id}/${action}`, {
                method: 'POST',
                credentials: 'include',
            })
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Could not update appeal.')
            }
            await loadAppeals()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }


    useEffect(() => {
        loadAppeals()
    }, [])

    return (
        <div>
            <h1 className="text-3xl font-bold">Admin: pending appeals</h1>
            {error && <p className="mt-4 text-red-700">{error}</p>}
            {!error && appeals.length === 0 && (
                <p className="mt-4">No appeals are waiting for review.</p>
            )}

            <div className="mt-4 space-y-3">
                {appeals.map((appeal) => (
                    <div key={appeal.id} className="rounded-lg bg-white p-4 shadow">
                        <h2 className="text-lg font-semibold">
                            {appeal.blood_type} in {appeal.city}
                        </h2>
                        <p>Hospital: {appeal.hospital}</p>
                        <p>Urgency: {appeal.urgency}</p>
                        <p>Deadline: {new Date(appeal.deadline).toLocaleDateString('en-GB')}</p>
                        <p>Phone: {appeal.phone}</p>
                        {appeal.description && <p>Description: {appeal.description}</p>}

                        <div className="mt-3 flex gap-2">
                            <button
                                onClick={() => decide(appeal.id, 'approve')}
                                className="rounded bg-green-700 px-3 py-1 text-white hover:bg-green-800"
                            >
                                Approve
                            </button>
                            <button
                                onClick={() => decide(appeal.id, 'reject')}
                                className="rounded bg-red-700 px-3 py-1 text-white hover:bg-red-800"
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AdminPage