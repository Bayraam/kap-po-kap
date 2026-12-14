import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { AppealDetails } from '../types/appealDetails'

function AppealDetailsPage() {
    const { id } = useParams()
    const [appeal, setAppeal] = useState<AppealDetails | null>(null)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    async function loadAppeal() {
        try {
            const response = await fetch(`http://localhost:3000/api/appeals/${id}`, {
                credentials: 'include',
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.error || 'Could not load appeal.')
            }
            setAppeal(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    useEffect(() => {
        loadAppeal()
    }, [id])

    async function respond() {
        setMessage('')
        setError('')
        try {
            const response = await fetch(`http://localhost:3000/api/appeals/${id}/respond`, {
                method: 'POST',
                credentials: 'include',
            })
            const data = await response.json()
            if (!response.ok) {
                setMessage(data.error || 'Could not send your response.')
                return
            }
            setMessage(data.message)
            await loadAppeal()
        } catch {
            setMessage('Could not reach the server.')
        }
    }

    if (error) return <p className="text-red-700">{error}</p>
    if (!appeal) return <p>Loading...</p>

    return (
        <div className="rounded-lg bg-white p-6 shadow">
            <h1 className="text-3xl font-bold">
                {appeal.blood_type} in {appeal.city}
            </h1>
            <p className="mt-3">Hospital: {appeal.hospital}</p>
            <p>Urgency: {appeal.urgency}</p>
            <p>Deadline: {new Date(appeal.deadline).toLocaleDateString('en-GB')}</p>
            {appeal.description && <p className="mt-3">{appeal.description}</p>}

            {appeal.phone ? (
                <p className="mt-4 rounded bg-green-100 p-3 font-semibold text-green-800">
                    Contact phone: {appeal.phone}
                </p>
            ) : (
                <p className="mt-4 rounded bg-gray-100 p-3 text-gray-700">
                    The contact phone is shown after you respond to this appeal.
                </p>
            )}

            {message && <p className="mt-4 rounded bg-yellow-100 p-3 text-yellow-900">{message}</p>}

            {!appeal.isOwner && !appeal.hasResponded && appeal.status === 'approved' && (
                <button
                    onClick={respond}
                    className="mt-4 rounded bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
                >
                    I can donate
                </button>
            )}
        </div>
    )
}

export default AppealDetailsPage