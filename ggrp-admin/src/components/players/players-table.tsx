'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Search, Ban, DollarSign, Eye } from 'lucide-react'
import type { PaginatedResponse } from '@/types/database'

export function PlayersTable() {
  const [players, setPlayers] = useState<PlayerData[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchPlayers()
  }, [currentPage, search])

  const fetchPlayers = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('admin_token')
      const response = await fetch(
        `/api/players?page=${currentPage}&limit=50&search=${encodeURIComponent(search)}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )
      const data: { success: boolean; data: PaginatedResponse<PlayerData> } = await response.json()
      
      if (data.success) {
        setPlayers(data.data.items)
        setTotalPages(data.data.totalPages)
      } else {
        console.error('Failed to fetch players:', data)
      }
    } catch (error) {
      console.error('Failed to fetch players:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBanPlayer = async (playerId: number) => {
    const reason = prompt('Enter ban reason:')
    if (!reason) return

    const duration = prompt('Enter ban duration in seconds (86400 = 1 day):')
    if (!duration) return

    try {
      const token = localStorage.getItem('admin_token')
      const response = await fetch('/api/players', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          action: 'ban',
          playerId,
          reason,
          duration: parseInt(duration)
        })
      })

      if (response.ok) {
        fetchPlayers() // Refresh the table
        alert('Player banned successfully')
      } else {
        const errorData = await response.json()
        alert(errorData.error || 'Failed to ban player')
      }
    } catch (error) {
      console.error('Ban player error:', error)
      alert('Failed to ban player')
    }
  }

  const handleUpdateMoney = async (playerId: number) => {
    const amount = prompt('Enter new money amount:')
    if (!amount) return

    try {
      const token = localStorage.getItem('admin_token')
      const response = await fetch('/api/players', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          action: 'updateMoney',
          playerId,
          amount: parseInt(amount)
        })
      })

      if (response.ok) {
        fetchPlayers()
        alert('Money updated successfully')
      } else {
        const errorData = await response.json()
        alert(errorData.error || 'Failed to update money')
      }
    } catch (error) {
      console.error('Update money error:', error)
      alert('Failed to update money')
    }
  }

  return (
    <div className="admin-card">
      {/* Search Header */}
      <div className="p-6 border-b border-admin-border">
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-admin-text-secondary" />
            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-admin-dark border border-admin-border rounded-md text-admin-text placeholder-admin-text-secondary focus:outline-none focus:ring-2 focus:ring-admin-primary"
            />
          </div>
          <Button onClick={() => fetchPlayers()}>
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
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                RP Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Money
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-admin-text-secondary uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-admin-border">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-admin-text-secondary">
                  Loading players...
                </td>
              </tr>
            ) : players.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-admin-text-secondary">
                  No players found
                </td>
              </tr>
            ) : (
              players.map((player) => (
                <tr key={player.id} className="hover:bg-admin-dark">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    {player.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-admin-text">
                    {player.login}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text-secondary">
                    {player.rp_name || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-admin-text">
                    ${(player.money || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {(player.ban_end && Date.now() < (player.ban_end * 1000)) || 
                     (player.user_ban_end && Date.now() < (player.user_ban_end * 1000)) ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Banned
                      </span>
                    ) : player.online ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Online
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Offline
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleUpdateMoney(player.id)}
                    >
                      <DollarSign className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleBanPlayer(player.id)}
                    >
                      <Ban className="h-4 w-4" />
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
