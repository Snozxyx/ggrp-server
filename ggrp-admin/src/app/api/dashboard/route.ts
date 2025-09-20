import { NextRequest, NextResponse } from 'next/server'
import { GGRPDatabase } from '@/lib/database'

export async function GET() {
  try {
    const stats = await GGRPDatabase.getServerStats()
    
    // Mock some additional real-time data that would come from the game server
    const recentActivity = [
      { player: 'John_Doe', action: 'Purchased vehicle', time: '2 minutes ago' },
      { player: 'Jane_Smith', action: 'Joined faction', time: '5 minutes ago' },
      { player: 'Mike_Johnson', action: 'Bought house', time: '10 minutes ago' },
      { player: 'Sarah_Wilson', action: 'Started business', time: '15 minutes ago' },
    ]
    
    return NextResponse.json({
      success: true,
      data: {
        stats: {
          onlinePlayers: 247, // This would be fetched from game server
          totalPlayers: stats.totalPlayers,
          totalVehicles: stats.totalVehicles,
          activeBusinesses: stats.activeBusinesses,
          serverRevenue: 54239, // Calculate from actual data
          cpuUsage: stats.cpuUsage,
          memoryUsage: stats.memoryUsage,
          networkUsage: stats.networkUsage
        },
        recentActivity
      }
    })
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}
