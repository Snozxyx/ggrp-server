import { NextRequest, NextResponse } from 'next/server'
import { GGRPDatabase } from '@/lib/database'
import { withAuth } from '@/lib/auth'

async function getVehiclesHandler(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '50')
    const offset = (page - 1) * limit
    
    const vehicles = await GGRPDatabase.getVehicles(limit, offset)
    
    // Get total count
    const [{ count: total }] = await GGRPDatabase.query('SELECT COUNT(*) as count FROM vehicle_entity')
    
    return NextResponse.json({
      success: true,
      data: {
        items: vehicles,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Vehicles API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch vehicles' },
      { status: 500 }
    )
  }
}

async function postVehiclesHandler(request: NextRequest & { admin: any }) {
  try {
    const body = await request.json()
    const { action, vehicleId, ...data } = body
    const adminName = request.admin.login
    
    switch (action) {
      case 'transfer':
        await GGRPDatabase.update(
          'vehicle_entity',
          { userId: data.newOwnerId },
          'id = ?',
          [vehicleId]
        )
        await GGRPDatabase.logAdminAction(
          adminName,
          'TRANSFER_VEHICLE',
          `Vehicle ID: ${vehicleId}`,
          `Transferred to user ID: ${data.newOwnerId}`
        )
        break
      
      case 'delete':
        await GGRPDatabase.delete('vehicle_entity', 'id = ?', [vehicleId])
        await GGRPDatabase.logAdminAction(
          adminName,
          'DELETE_VEHICLE',
          `Vehicle ID: ${vehicleId}`,
          data.reason
        )
        break
      
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Vehicles API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(getVehiclesHandler)
export const POST = withAuth(postVehiclesHandler)
