import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import Login from './pages/Login'
import DirectorDashboard from './pages/DirectorDashboard'
import AdminDashboard from './pages/AdminDashboard'
import NotAuthorized from './pages/NotAuthorized'

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export default function App() {
  const { initialize } = useAuthStore()

  useEffect(() => {
    // Initialize auth from stored token
    initialize()
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<NotAuthorized />} />

        {/* Director Dashboard - Only for DIRECTOR role */}
        <Route
          path="/director"
          element={
            <ProtectedRoute requiredRole="DIRECTOR">
              <DirectorDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard - Only for ADMIN role */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
