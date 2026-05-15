import { create } from 'zustand'

export type UserRole = 'Normal User' | 'Admin Maker' | 'Admin Checker'

interface User {
  username: string
  accessToken?: string
  roles: UserRole[]
  tenantId: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string, tenant: string) => Promise<boolean>
  logout: () => void
  hasRole: (role: UserRole) => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (username: string, _password: string, tenant: string) => {
    set({ isLoading: true })
    // Mock login — replace with real Keycloak integration
    await new Promise(resolve => setTimeout(resolve, 800))
    const mockUser: User = {
      username,
      accessToken: 'mock-jwt-token',
      roles: ['Normal User', 'Admin Maker', 'Admin Checker'],
      tenantId: tenant,
    }
    set({ user: mockUser, isAuthenticated: true, isLoading: false })
    sessionStorage.setItem('pheeCredentials', JSON.stringify(mockUser))
    return true
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
    sessionStorage.removeItem('pheeCredentials')
  },

  hasRole: (role: UserRole) => {
    const { user } = get()
    return user?.roles.includes(role) ?? false
  },
}))
