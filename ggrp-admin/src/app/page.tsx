'use client'

import { AdminLayout } from '@/components/layout/admin-layout'
import { DashboardOverview } from '@/components/dashboard/dashboard-overview'
import { useAuth } from '@/components/auth-provider'

export default function HomePage() {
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
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-admin-text-secondary">
            Welcome to the GGRP Administration Panel
          </p>
        </div>
        <DashboardOverview />
      </div>
    </AdminLayout>
  )
}
