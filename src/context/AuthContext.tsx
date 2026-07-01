import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'

export interface User {
  id: string
  email: string
  fullName: string
  phone?: string
  company?: string
  credits: number
  balance: number
  settings: {
    theme: string
    notifications: boolean
  }
}

export interface Transaction {
  id: string
  type: string
  amount: number
  description: string
  dealRef?: string
  contractRef?: string
  businessUnit?: string
  date: string
  status: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  transactions: Transaction[]
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, fullName: string) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
  updateSettings: (settings: Partial<User['settings']>) => Promise<void>
  refreshTransactions: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

const API = '/api'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ofuq-token'))
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  const authFetch = useCallback(async (path: string, options: RequestInit = {}) => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    }
    if (token) headers.Authorization = `Bearer ${token}`

    const res = await fetch(`${API}${path}`, { ...options, headers })
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Request failed' }))
      throw new Error(err.message || 'Request failed')
    }
    return res.json()
  }, [token])

  const refreshTransactions = useCallback(async () => {
    if (!token) return
    try {
      const data = await authFetch('/transactions')
      setTransactions(data.transactions)
    } catch {
      setTransactions([])
    }
  }, [token, authFetch])

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    authFetch('/auth/me')
      .then((data) => {
        setUser(data.user)
        return authFetch('/transactions')
      })
      .then((data) => setTransactions(data.transactions))
      .catch(() => {
        localStorage.removeItem('ofuq-token')
        setToken(null)
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [token, authFetch])

  const login = async (email: string, password: string) => {
    const data = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(async (res) => {
      if (!res.ok) {
        const err = await res.json().catch(() => ({ message: 'Login failed' }))
        throw new Error(err.message)
      }
      return res.json()
    })
    localStorage.setItem('ofuq-token', data.token)
    setToken(data.token)
    setUser(data.user)
    setTransactions(data.transactions || [])
  }

  const register = async (email: string, password: string, fullName: string) => {
    const data = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName }),
    }).then(async (res) => {
      if (!res.ok) {
        const err = await res.json().catch(() => ({ message: 'Registration failed' }))
        throw new Error(err.message)
      }
      return res.json()
    })
    localStorage.setItem('ofuq-token', data.token)
    setToken(data.token)
    setUser(data.user)
    setTransactions([])
  }

  const logout = () => {
    localStorage.removeItem('ofuq-token')
    setToken(null)
    setUser(null)
    setTransactions([])
  }

  const updateProfile = async (data: Partial<User>) => {
    const result = await authFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    })
    setUser(result.user)
  }

  const updateSettings = async (settings: Partial<User['settings']>) => {
    const result = await authFetch('/auth/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    })
    setUser(result.user)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        transactions,
        loading,
        login,
        register,
        logout,
        updateProfile,
        updateSettings,
        refreshTransactions,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
