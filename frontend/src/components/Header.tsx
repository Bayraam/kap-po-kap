import { Link } from 'react-router-dom'

function Header() {
    return (
        <header className="flex items-center justify-between bg-red-700 px-6 py-4 text-white">
            <Link to="/" className="text-2xl font-bold">
                Kap po kap
            </Link>
            <nav className="flex gap-4">
                <Link to="/" className="hover:underline">Home</Link>
                <Link to="/appeals" className="hover:underline">Appeals</Link>
                <Link to="/appeals/new" className="hover:underline">Create appeal</Link>
                <Link to="/my-appeals" className="hover:underline">My appeals</Link>
                <Link to="/admin" className="hover:underline">Admin</Link>
            </nav>
        </header>
    )
}

export default Header