import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AppealsPage from './pages/AppealsPage'
import MyAppealsPage from './pages/MyAppealsPage'
import CreateAppealPage from './pages/CreateAppealPage'
import AdminPage from './pages/AdminPage'
import AppealDetailsPage from './pages/AppealDetailsPage'



function App() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 p-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/appeals" element={<AppealsPage />} />
          <Route path="/my-appeals" element={<MyAppealsPage />} />
          <Route path="/appeals/new" element={<CreateAppealPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/appeals/:id" element={<AppealDetailsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App