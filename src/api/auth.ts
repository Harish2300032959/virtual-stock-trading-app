import { apiClient } from './client'
import type { User } from '@/types'

// Mock users
const mockUsers: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
  },
  {
    id: '2',
    email: 'test@example.com',
    name: 'Test User',
  },
]

// Mock API handlers
export const authApi = {
  // Login
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    
    // Mock authentication - accept any password for demo users
    const user = mockUsers.find((u) => u.email === email)
    if (!user) {
      throw new Error('Invalid email or password')
    }

    // In a real app: return apiClient.post('/auth/login', { email, password }).then(res => res.data)
    const token = `mock_token_${Date.now()}`
    return { user, token }
  },

  // Logout
  logout: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    // In a real app: return apiClient.post('/auth/logout')
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    
    const token = localStorage.getItem('auth_token')
    if (!token) {
      throw new Error('Not authenticated')
    }

    // In a real app: return apiClient.get('/auth/me').then(res => res.data)
    return mockUsers[0]
  },
}

