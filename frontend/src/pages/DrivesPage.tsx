import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import type { Drive } from '../types/drive'

function DrivesPage() {
    const [drives, setDrives] = useState<Drive[]>([])
    const [cityFilter, setCityFilter] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const { user } = useAuth()
    const { lang } = useLanguage()

    const copy = {
        en: {
            title: 'Blood Drives',
            subtitle: 'Upcoming organized blood donation events across Bosnia and Herzegovina',
            organize: '+ Organize drive',
            placeholder: 'Filter by city (e.g. Sarajevo, Travnik)...',
            search: 'Search',
            reset: 'Reset',
            loading: 'Loading blood drives...',
            empty: 'No upcoming blood drives found.',
            date: 'Date',
            organizer: 'Organized by',
            details: 'Details',
            loadError: 'Could not load blood drives.',
            genericError: 'Something went wrong.',
        },
        bs: {
            title: 'Akcije darivanja krvi',
            subtitle: 'Nadolazeći organizovani događaji darivanja krvi širom Bosne i Hercegovine',
            organize: '+ Organizuj akciju',
            placeholder: 'Filtriraj po gradu (npr. Sarajevo, Travnik)...',
            search: 'Traži',
            reset: 'Poništi',
            loading: 'Učitavanje akcija...',
            empty: 'Trenutno nema nadolazećih akcija darivanja krvi.',
            date: 'Datum',
            organizer: 'Organizator',
            details: 'Detalji',
            loadError: 'Nije moguće učitati akcije darivanja krvi.',
            genericError: 'Došlo je do greške.',
        },
    }[lang]

    async function loadDrives(city = '') {
        setLoading(true)
        setError('')
        try {
            const query = city.trim() ? `?city=${encodeURIComponent(city.trim())}` : ''
            const res = await fetch(`http://localhost:3000/api/drives${query}`)
            if (!res.ok) throw new Error(copy.loadError)
            const data: Drive[] = await res.json()
            setDrives(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : copy.genericError)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadDrives()
    }, [])

    function handleFilterSubmit(e: React.FormEvent) {
        e.preventDefault()
        loadDrives(cityFilter)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">{copy.title}</h1>
                    <p className="mt-1 text-sm text-gray-600">{copy.subtitle}</p>
                </div>

                {user?.role === 'admin' && (
                    <Link
                        to="/drives/new"
                        className="rounded bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
                    >
                        {copy.organize}
                    </Link>
                )}
            </div>

            {/* Filter po gradu */}
            <form onSubmit={handleFilterSubmit} className="flex gap-2 rounded-lg bg-white p-4 shadow">
                <input
                    type="text"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    placeholder={copy.placeholder}
                    className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm focus:border-red-600 focus:outline-none"
                />
                <button
                    type="submit"
                    className="rounded bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
                >
                    {copy.search}
                </button>
                {cityFilter && (
                    <button
                        type="button"
                        onClick={() => {
                            setCityFilter('')
                            loadDrives('')
                        }}
                        className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                        {copy.reset}
                    </button>
                )}
            </form>

            {error && <p className="text-red-700">{error}</p>}

            {loading ? (
                <p className="text-gray-600">{copy.loading}</p>
            ) : drives.length === 0 ? (
                <div className="rounded-lg bg-white p-6 shadow">
                    <p className="text-gray-600">{copy.empty}</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {drives.map((drive) => (
                        <div key={drive.id} className="rounded-lg bg-white p-4 shadow">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-800">{drive.title}</h2>
                                    <p className="text-sm text-gray-600">
                                        <strong>{drive.city}</strong> — {drive.location}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {copy.date}:{' '}
                                        <strong>{new Date(drive.drive_date).toLocaleDateString('en-GB')}</strong>
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {copy.organizer}: {drive.organizer_name}
                                    </p>
                                </div>

                                <Link
                                    to={`/drives/${drive.id}`}
                                    className="rounded bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
                                >
                                    {copy.details}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default DrivesPage