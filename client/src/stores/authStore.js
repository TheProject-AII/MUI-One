import { create } from 'zustand'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  token: localStorage.getItem('token') || null,

  initialize: () => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    if (token && user) {
      set({
        token,
        user: JSON.parse(user),
        isAuthenticated: true,
      })
    }
  },

  login: async (username, password) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      // For now, using mock data
      const mockUser = {
        id: 'user123',
        name: 'John Director',
        username: username,
        email: 'john@example.com',
        role: 'DIRECTOR',
      }

      const mockToken = 'mock-jwt-token-' + Date.now()

      localStorage.setItem('token', mockToken)
      localStorage.setItem('user', JSON.stringify(mockUser))

      set({
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
        isLoading: false,
      })

      return true
    } catch (error) {
      set({
        error: error.message || 'Login failed',
        isLoading: false,
      })
      return false
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  refreshToken: async () => {
    // TODO: Implement token refresh logic
    console.log('Token refresh needed')
  },
}))
