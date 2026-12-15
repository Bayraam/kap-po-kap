import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Drive } from '../types/drive'

function DriveDetailsPage() {
    const { id } = useParams()
    const [drive, setDrive] = useState<Drive | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchDrive() {
            try {
                const res = await fetch(`http://localhost:3000/api/drives/${id}`)
                if (!res.ok) {
                    const data = await res.json()
                    throw new Error(data.error || 'Could not load blood drive.')
                }
                const data: Drive = await res.json()
                setDrive(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Something went wrong.')
            } finally {
                setLoading(false)
            }
        }

        fetchDrive()
    }, [id])

    if (loading) {
        return <p className="text-gray-600">Loading drive details...</p>
    }

    if (error || !drive) {
        return (
            <div className="space-y-4">
                <p className="text-red-700">{error || 'Blood drive not found.'}</p>
                <Link to="/drives" className="text-sm text-red-700 hover:underline">
                    ← Back to all drives
                </Link>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-2xl space-y-4">
            <Link to="/drives" className="inline-block text-sm text-red-700 hover:underline">
                ← Back to all drives
            </Link>

            <div className="rounded-lg bg-white p-6 shadow space-y-4">
                <div>
                    <span className="inline-block rounded bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                        Organized Blood Drive
                    </span>
                    <h1 className="mt-2 text-2xl font-bold text-gray-800">{drive.title}</h1>
                </div>

                <div className="grid grid-cols-1 gap-3 border-y py-4 text-sm sm:grid-cols-2">
                    <div>
                        <p className="text-gray-500">City</p>
                        <p className="font-semibold text-gray-800">{drive.city}</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Date</p>
                        <p className="font-semibold text-gray-800">
                            {new Date(drive.drive_date).toLocaleDateString('en-GB')}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500">Location</p>
                        <p className="font-semibold text-gray-800">{drive.location}</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Organizer</p>
                        <p className="font-semibold text-gray-800">{drive.organizer_name}</p>
                    </div>
                </div>

                {drive.description && (
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700">Additional information</h2>
                        <p className="mt-1 whitespace-pre-line text-sm text-gray-600">
                            {drive.description}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DriveDetailsPage