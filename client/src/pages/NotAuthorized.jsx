import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotAuthorized() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">403</h1>
        <p className="text-2xl text-red-100 mb-8">Access Denied</p>
        <p className="text-red-100 mb-8">You do not have permission to access this resource.</p>
        <button
          onClick={() => navigate('/login')}
          className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition"
        >
          Back to Login
        </button>
      </div>
    </div>
  )
}
