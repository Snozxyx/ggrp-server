'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Shield, User, Lock, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login, password }),
      })

      const data = await response.json()

      if (data.success) {
        // Store token in localStorage
        localStorage.setItem('admin_token', data.data.token)
        localStorage.setItem('admin_user', JSON.stringify(data.data.admin))
        
        // Redirect to dashboard
        router.push('/')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-admin-dark flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="h-16 w-16 bg-admin-primary rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-admin-text">
            GGRP Admin Panel
          </h2>
          <p className="mt-2 text-sm text-admin-text-secondary">
            Sign in to access the administration panel
          </p>
          <p className="mt-1 text-xs text-admin-text-secondary">
            Admin level 8+ required
          </p>
        </div>

        {/* Login Form */}
        <div className="admin-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-md p-4 flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="login" className="block text-sm font-medium text-admin-text mb-2">
                Admin Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-admin-text-secondary" />
                <input
                  id="login"
                  name="login"
                  type="text"
                  required
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  className="pl-10 pr-4 py-3 w-full bg-admin-dark border border-admin-border rounded-md text-admin-text placeholder-admin-text-secondary focus:outline-none focus:ring-2 focus:ring-admin-primary focus:border-transparent"
                  placeholder="Enter your admin username"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-admin-text mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-admin-text-secondary" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-4 py-3 w-full bg-admin-dark border border-admin-border rounded-md text-admin-text placeholder-admin-text-secondary focus:outline-none focus:ring-2 focus:ring-admin-primary focus:border-transparent"
                  placeholder="Enter your password"
                  disabled={loading}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full py-3 admin-button"
              disabled={loading || !login.trim() || !password.trim()}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Signing in...</span>
                </div>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-admin-text-secondary">
              Access is restricted to authorized administrators only
            </p>
          </div>
        </div>

        {/* Info Panel */}
        <div className="admin-card p-6">
          <h3 className="text-sm font-medium text-admin-text mb-3">Access Requirements</h3>
          <ul className="space-y-2 text-xs text-admin-text-secondary">
            <li className="flex items-center space-x-2">
              <div className="h-1 w-1 bg-admin-primary rounded-full"></div>
              <span>Admin level 8 or higher required</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="h-1 w-1 bg-admin-primary rounded-full"></div>
              <span>Account must not be banned</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="h-1 w-1 bg-admin-primary rounded-full"></div>
              <span>All actions are logged for security</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
