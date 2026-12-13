import { useEffect, useState } from 'react'
import type { PublicAppeal } from '../types/publicAppeal'
import { Link } from 'react-router-dom'



const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

function AppealsPage() {
    const [appeals, setAppeals] = useState<PublicAppeal[]>([])
    const [city, setCity] = useState('')
    const [bloodType, setBloodType] = useState('')
    const [error, setError] = useState('')

    async function loadAppeals() {
        try {
            const params = new URLSearchParams()
            if (city.trim()) params.set('city', city.trim())
            if (bloodType) params.set('blood_type', bloodType)

            const response = await fetch(`http://localhost:3000/api/appeals?${params.toString()}`)
            if (!response.ok) {
                throw new Error('Could not load appeals.')
            }
            const data: PublicAppeal[] = await response.json()
            setAppeals(data)
            setError('')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
    }

    useEffect(() => {
        loadAppeals()
    }, [])


    function handleSearch(event: React.FormEvent) {
        event.preventDefault()
        loadAppeals()
    }

    return (
        <div>
            <h1 className="text-3xl font-bold">Appeals</h1>

            <form onSubmit={handleSearch} className="mt-4 flex flex-wrap gap-3 rounded-lg bg-white p-4 shadow">
                <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    className="rounded border border-gray-300 p-2"
                />
                <select
                    value={bloodType}
                    onChange={(event) => setBloodType(event.target.value)}
                    className="rounded border border-gray-300 p-2"
                >
                    <option value="">All blood types</option>
                    {BLOOD_TYPES.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
                <button
                    type="submit"
                    className="rounded bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
                >
                    Search
                </button>
            </form>

            {error && <p className="mt-4 text-red-700">{error}</p>}
            {!error && appeals.length === 0 && (
                <p className="mt-4">No appeals match your search.</p>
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
                        {appeal.description && <p>{appeal.description}</p>}
                        <Link to={`/appeals/${appeal.id}`} className="mt-2 inline-block text-red-700 underline">
                            View details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}



export default AppealsPage

