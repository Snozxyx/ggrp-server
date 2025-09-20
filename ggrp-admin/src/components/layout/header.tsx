'use client'

import React from 'react'
import { Bell, Search, User, LogOut } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { Button } from '@/components/ui/button'

export function Header() {
  const { admin, logout } = useAuth()

  return (
    <header className="h-16 bg-admin-panel border-b border-admin-border flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-admin-text-secondary" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-admin-dark border border-admin-border rounded-md text-admin-text placeholder-admin-text-secondary focus:outline-none focus:ring-2 focus:ring-admin-primary"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-admin-text-secondary hover:text-admin-text transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-sm font-medium text-admin-text">
              {admin?.login || 'Admin User'}
            </div>
            <div className="text-xs text-admin-text-secondary">
              Level {admin?.admin_level || 0}
            </div>
          </div>
          <div className="h-8 w-8 bg-admin-primary rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={logout}
            className="text-admin-text-secondary hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
