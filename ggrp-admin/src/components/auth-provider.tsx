'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

interface AdminUser {
  id: number
  login: string
  admin_level: number
  email?: string
  social_name?: string
}

interface AuthContextType {
  admin: AdminUser | null
  token: string | null
  login: (token: string, admin: AdminUser) => void
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check for stored auth data
    const storedToken = localStorage.getItem('admin_token')
    const storedAdmin = localStorage.getItem('admin_user')

    if (storedToken && storedAdmin) {
      try {
        const adminData = JSON.parse(storedAdmin)
        setToken(storedToken)
        setAdmin(adminData)
      } catch (error) {
        console.error('Error parsing stored admin data:', error)
        logout()
      }
    }
    
    setLoading(false)
  }, [])

  useEffect(() => {
    // Redirect logic based on auth state
    if (!loading) {
      const isLoginPage = pathname === '/login'
      
      if (!admin && !isLoginPage) {
        router.push('/login')
      } else if (admin && isLoginPage) {
        router.push('/')
      }
    }
  }, [admin, loading, pathname, router])

  const login = (token: string, admin: AdminUser) => {
    localStorage.setItem('admin_token', token)
    localStorage.setItem('admin_user', JSON.stringify(admin))
    setToken(token)
    setAdmin(admin)
  }

  const logout = async () => {
    try {
      if (token) {
        await fetch('/api/auth', {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
      setToken(null)
      setAdmin(null)
      router.push('/login')
    }
  }

  return (
    <AuthContext.Provider value={{ admin, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// HOC for protecting pages
export function withAuthCheck(Component: React.ComponentType) {
  return function AuthenticatedComponent(props: any) {
    const { admin, loading } = useAuth()
    
    if (loading) {
      return (
        <div className="min-h-screen bg-admin-dark flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-admin-primary mx-auto"></div>
            <p className="text-admin-text-secondary mt-4">Loading...</p>
          </div>
        </div>
      )
    }

    if (!admin) {
      return null // Will be redirected by AuthProvider
    }

    return <Component {...props} />
  }
}
