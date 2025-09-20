'use client'

import { AdminLayout } from '@/components/layout/admin-layout'
import { PlayersTable } from '@/components/players/players-table'
import { useAuth } from '@/components/auth-provider'

export default function PlayersPage() {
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

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Player Management</h1>
          <p className="text-admin-text-secondary">
            Manage player accounts, bans, money, and inventory
          </p>
        </div>
        <PlayersTable />
      </div>
    </AdminLayout>
  )
}
