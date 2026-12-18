import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import AppealsPage from './pages/AppealsPage'
import MyAppealsPage from './pages/MyAppealsPage'
import CreateAppealPage from './pages/CreateAppealPage'
import AdminPage from './pages/AdminPage'
import AppealDetailsPage from './pages/AppealDetailsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DonorProfilePage from './pages/DonorProfilePage'
import AppealsForMePage from './pages/AppealsForMePage'
import DrivesPage from './pages/DrivesPage'
import DriveDetailsPage from './pages/DriveDetailsPage'
import CreateDrivePage from './pages/CreateDrivePage'
import AboutPage from './pages/AboutPage'
import ArticlePage from './pages/ArticlePage'

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 p-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/appeals" element={<AppealsPage />} />
          <Route path="/appeals/:id" element={<AppealDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/drives/:id" element={<DriveDetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />

          <Route path="/drives" element={<DrivesPage />} />
          <Route
            path="/drives/new"
            element={
              <ProtectedRoute requireAdmin>
                <CreateDrivePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appeals-for-me"
            element={
              <ProtectedRoute>
                <AppealsForMePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/donor-profile"
            element={
              <ProtectedRoute>
                <DonorProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-appeals"
            element={
              <ProtectedRoute>
                <MyAppealsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appeals/new"
            element={
              <ProtectedRoute>
                <CreateAppealPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App