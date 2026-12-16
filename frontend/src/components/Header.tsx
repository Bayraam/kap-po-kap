import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

function Header() {
    const { user, logout } = useAuth()
    const { lang, setLang, t } = useLanguage()
    const navigate = useNavigate()
    const [hubOpen, setHubOpen] = useState(false)
    const [userMenuOpen, setUserMenuOpen] = useState(false)
    const headerRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
                setHubOpen(false)
                setUserMenuOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    async function handleLogout() {
        setHubOpen(false)
        setUserMenuOpen(false)
        await logout()
        navigate('/login')
    }

    const copy =
        lang === 'bs'
            ? {
                bloodHub: 'Blood hub',
                bloodAppealsTitle: 'Blood appeals',
                bloodAppealsDesc: 'Pregled aktivnih zahtjeva za krv',
                bloodDrivesTitle: 'Blood drives',
                bloodDrivesDesc: 'Pronađi akcije darivanja krvi',
                createAppealTitle: 'Create an appeal',
                createAppealDesc: 'Zatraži krv za nekoga',
                myAppealsTitle: 'My appeals',
                myAppealsDesc: 'Upravljaj svojim zahtjevima',
                donorProfileTitle: 'Donor profile',
                donorProfileDesc: 'Tvoji podaci darivaoca',
                appealsForMeTitle: 'Appeals for me',
                appealsForMeDesc: 'Zahtjevi koji odgovaraju tvom profilu',
                signedIn: 'Prijavljen kao',
            }
            : {
                bloodHub: 'Blood hub',
                bloodAppealsTitle: 'Blood appeals',
                bloodAppealsDesc: 'Browse active blood requests',
                bloodDrivesTitle: 'Blood drives',
                bloodDrivesDesc: 'Find donation events',
                createAppealTitle: 'Create an appeal',
                createAppealDesc: 'Request blood for someone',
                myAppealsTitle: 'My appeals',
                myAppealsDesc: 'Manage your requests',
                donorProfileTitle: 'Donor profile',
                donorProfileDesc: 'Your donor information',
                appealsForMeTitle: 'Appeals for me',
                appealsForMeDesc: 'Requests matching your profile',
                signedIn: 'Signed in',
            }

    return (
        <header
            ref={headerRef}
            className="flex flex-wrap items-center justify-between gap-4 bg-red-700 px-6 py-3.5 text-white shadow-sm md:grid md:grid-cols-3"
        >
            {/* Left: Brand name */}
            <div className="md:justify-self-start">
                <Link
                    to="/"
                    className="text-xl font-bold tracking-tight"
                    onClick={() => {
                        setHubOpen(false)
                        setUserMenuOpen(false)
                    }}
                >
                    {t('brand')}
                </Link>
            </div>

            {/* Center: Home, About, Blood hub */}
            <nav className="flex items-center gap-5 text-sm font-medium md:justify-self-center">
                <Link
                    to="/"
                    className="hover:underline"
                    onClick={() => {
                        setHubOpen(false)
                        setUserMenuOpen(false)
                    }}
                >
                    {t('home')}
                </Link>
                <Link
                    to="/about"
                    className="hover:underline"
                    onClick={() => {
                        setHubOpen(false)
                        setUserMenuOpen(false)
                    }}
                >
                    {t('about')}
                </Link>

                {/* Blood hub dropdown */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => {
                            setHubOpen((prev) => !prev)
                            setUserMenuOpen(false)
                        }}
                        className="rounded-lg bg-red-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-900"
                    >
                        {copy.bloodHub} ⌄
                    </button>

                    {hubOpen && (
                        <div className="absolute left-1/2 z-30 mt-2 w-72 -translate-x-1/2 rounded-xl border border-gray-200 bg-white p-2 text-gray-800 shadow-xl">
                            <Link
                                to="/appeals"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.bloodAppealsTitle}</p>
                                <p className="text-xs text-gray-500">{copy.bloodAppealsDesc}</p>
                            </Link>

                            <Link
                                to="/drives"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.bloodDrivesTitle}</p>
                                <p className="text-xs text-gray-500">{copy.bloodDrivesDesc}</p>
                            </Link>

                            <div className="my-1 border-t border-gray-100" />

                            <Link
                                to="/appeals/new"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.createAppealTitle}</p>
                                <p className="text-xs text-gray-500">{copy.createAppealDesc}</p>
                            </Link>

                            <Link
                                to="/my-appeals"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.myAppealsTitle}</p>
                                <p className="text-xs text-gray-500">{copy.myAppealsDesc}</p>
                            </Link>

                            <Link
                                to="/donor-profile"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.donorProfileTitle}</p>
                                <p className="text-xs text-gray-500">{copy.donorProfileDesc}</p>
                            </Link>

                            <Link
                                to="/appeals-for-me"
                                onClick={() => setHubOpen(false)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-red-50"
                            >
                                <p className="text-sm font-semibold text-gray-900">{copy.appealsForMeTitle}</p>
                                <p className="text-xs text-gray-500">{copy.appealsForMeDesc}</p>
                            </Link>
                        </div>
                    )}
                </div>

                {user?.role === 'admin' && (
                    <Link
                        to="/admin"
                        className="hover:underline"
                        onClick={() => {
                            setHubOpen(false)
                            setUserMenuOpen(false)
                        }}
                    >
                        {t('admin')}
                    </Link>
                )}
            </nav>

            {/* Right: User menu and language switcher */}
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium md:justify-self-end">
                {user ? (
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                setUserMenuOpen((prev) => !prev)
                                setHubOpen(false)
                            }}
                            className="flex items-center gap-2 rounded-lg bg-red-800/90 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-900"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-red-700">
                                {user.full_name?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                            <span>{user.full_name}</span>
                            <span className="text-xs">⌄</span>
                        </button>

                        {userMenuOpen && (
                            <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 text-gray-800 shadow-xl">
                                <div className="border-b border-gray-100 px-3 py-2">
                                    <p className="text-xs text-gray-500">{copy.signedIn}</p>
                                    <p className="truncate text-sm font-semibold text-gray-900">
                                        {user.full_name}
                                    </p>
                                </div>

                                <Link
                                    to="/donor-profile"
                                    onClick={() => setUserMenuOpen(false)}
                                    className="mt-1 block rounded-lg px-3 py-2 text-sm hover:bg-red-50 hover:text-red-700"
                                >
                                    {t('donorProfile')}
                                </Link>
                                <Link
                                    to="/my-appeals"
                                    onClick={() => setUserMenuOpen(false)}
                                    className="block rounded-lg px-3 py-2 text-sm hover:bg-red-50 hover:text-red-700"
                                >
                                    {t('myAppeals')}
                                </Link>

                                <div className="my-1 border-t border-gray-100" />

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50"
                                >
                                    {t('logout')}
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="hover:underline">
                            {t('login')}
                        </Link>
                        <Link
                            to="/register"
                            className="rounded-lg bg-white px-3 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                        >
                            {t('register')}
                        </Link>
                    </>
                )}

                <div className="flex items-center gap-1 rounded-lg bg-red-800 p-1 text-xs font-semibold">
                    <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`rounded px-2 py-0.5 ${lang === 'en' ? 'bg-white text-red-700' : 'text-red-100 hover:text-white'
                            }`}
                    >
                        EN
                    </button>
                    <button
                        type="button"
                        onClick={() => setLang('bs')}
                        className={`rounded px-2 py-0.5 ${lang === 'bs' ? 'bg-white text-red-700' : 'text-red-100 hover:text-white'
                            }`}
                    >
                        BS
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header