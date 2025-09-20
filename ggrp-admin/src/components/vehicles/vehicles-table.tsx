'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Car, User, Trash2 } from 'lucide-react'

interface Vehicle {
  id: number
  model: string
  position: string // JSON string
  color_primary: string // JSON array
  color_secondary: string // JSON array
  number: string
  tax: number
  cost: number
  donate: number
  fuel: number
  key: number
  keyProtect: number
  fine: number
  fine_day: number
  fine_reason?: string
  tuning_data: string // JSON array
  livery: number
  dirt: number
  userId?: number
  familyId?: number
  owner_name?: string // From JOIN
}

export function VehiclesTable() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchVehicles()
  }, [currentPage])

  const fetchVehicles = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('admin_token')
      const response = await fetch(
        `/api/vehicles?page=${currentPage}&limit=50`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )
      const data = await response.json()
      
      if (data.success) {
        setVehicles(data.data.items)
        setTotalPages(data.data.totalPages)
      }
    } catch (error) {
      console.error('Failed to fetch vehicles:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTransferVehicle = async (vehicleId: number) => {
    const newOwnerId = prompt('Enter new owner ID:')
    if (!newOwnerId) return

    try {
      const token = localStorage.getItem('admin_token')
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          action: 'transfer',
          vehicleId,
          newOwnerId: parseInt(newOwnerId)
        })
      })

      if (response.ok) {
        fetchVehicles()
        alert('Vehicle transferred successfully')
      } else {
        const errorData = await response.json()
        alert(errorData.error || 'Failed to transfer vehicle')
      }
    } catch (error) {
      console.error('Transfer vehicle error:', error)
      alert('Failed to transfer vehicle')
    }
  }

  const handleDeleteVehicle = async (vehicleId: number) => {
    const reason = prompt('Enter deletion reason:')
    if (!reason) return

    if (!confirm('Are you sure you want to delete this vehicle?')) return

    try {
      const token = localStorage.getItem('admin_token')
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          action: 'delete',
          vehicleId,
          reason
        })
      })

      if (response.ok) {
        fetchVehicles()
        alert('Vehicle deleted successfully')
      } else {
        const errorData = await response.json()
        alert(errorData.error || 'Failed to delete vehicle')
      }
    } catch (error) {
      console.error('Delete vehicle error:', error)
      alert('Failed to delete vehicle')
    }
  }

  return (
    <div className="admin-card">
      {/* Header */}
      <div className="p-6 border-b border-admin-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-admin-text">Vehicle Database</h3>
          <Button onClick={() => fetchVehicles()}>
            Refresh
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-admin-dark">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Model
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Owner
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Cost
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Plate
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Fuel
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Tax
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-admin-border">
            {loading ? (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-admin-text-secondary">
                  Loading vehicles...
                </td>
              </tr>
            ) : vehicles.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-admin-text-secondary">
                  No vehicles found
                </td>
              </tr>
            ) : (
              vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-admin-dark">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    {vehicle.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-admin-text">
                    {vehicle.model}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                    {vehicle.owner_name || 'No Owner'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    ${vehicle.cost?.toLocaleString() || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    {vehicle.number || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    {vehicle.fuel || 0}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    ${vehicle.tax?.toLocaleString() || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleTransferVehicle(vehicle.id)}
                    >
                      <User className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDeleteVehicle(vehicle.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-admin-border flex items-center justify-between">
        <div className="text-sm text-admin-text-secondary">
          Page {currentPage} of {totalPages}
        </div>
        <div className="space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
