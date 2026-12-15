import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreateDrivePage() {
    const [title, setTitle] = useState('')
    const [city, setCity] = useState('')
    const [location, setLocation] = useState('')
    const [driveDate, setDriveDate] = useState('')
    const [description, setDescription] = useState('')
    const [errors, setErrors] = useState<string[]>([])
    const [submitting, setSubmitting] = useState(false)

    const navigate = useNavigate()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setErrors([])
        setSubmitting(true)

        try {
            const res = await fetch('http://localhost:3000/api/drives', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    title,
                    city,
                    location,
                    drive_date: driveDate,
                    description,
                }),
            })

            const data = await res.json()
            if (!res.ok) {
                setErrors(data.errors || ['Could not create blood drive.'])
                return
            }

            navigate(`/drives/${data.id}`)
        } catch {
            setErrors(['Could not reach the server.'])
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="mx-auto max-w-lg rounded-lg bg-white p-6 shadow">
            <h1 className="mb-4 text-2xl font-bold text-gray-800">Organize a Blood Drive</h1>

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
                        Title
                    </label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Red Cross Spring Blood Drive"
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                            Date
                        </label>
                        <input
                            type="date"
                            required
                            value={driveDate}
                            onChange={(e) => setDriveDate(e.target.value)}
                            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Exact location
                    </label>
                    <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Cantonal Hospital Travnik, Main Hall"
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Description (optional)
                    </label>
                    <textarea
                        rows={4}
                        maxLength={1000}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Hours, requirements, or notes for donors..."
                        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-red-600 focus:outline-none"
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded bg-red-700 py-2 font-semibold text-white hover:bg-red-800 disabled:opacity-50"
                >
                    {submitting ? 'Publishing...' : 'Publish blood drive'}
                </button>
            </form>
        </div>
    )
}

export default CreateDrivePage