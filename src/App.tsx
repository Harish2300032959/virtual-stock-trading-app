import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { PortfolioProvider } from '@/contexts/PortfolioContext'
import { useToast } from '@/hooks/useToast'
import { ToastProvider } from '@/components/ToastProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { PrivateRoute } from '@/components/PrivateRoute'
import { Login } from '@/pages/Login'
import { Dashboard } from '@/pages/Dashboard'
import { Portfolio } from '@/pages/Portfolio'
import { Market } from '@/pages/Market'
import { Tutorials } from '@/pages/Tutorials'
import { Competitions } from '@/pages/Competitions'
import '@/styles/index.css'

const AppContent = () => {
  const toast = useToast()

  return (
    <ToastProvider toasts={toast.toasts} removeToast={toast.removeToast}>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/portfolio"
                element={
                  <PrivateRoute>
                    <Portfolio />
                  </PrivateRoute>
                }
              />
              <Route
                path="/market"
                element={
                  <PrivateRoute>
                    <Market />
                  </PrivateRoute>
                }
              />
              <Route
                path="/competitions"
                element={
                  <PrivateRoute>
                    <Competitions />
                  </PrivateRoute>
                }
              />
              <Route
                path="/tutorials"
                element={
                  <PrivateRoute>
                    <Tutorials />
                  </PrivateRoute>
                }
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ToastProvider>
  )
}

function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <AppContent />
      </PortfolioProvider>
    </AuthProvider>
  )
}

export default App

