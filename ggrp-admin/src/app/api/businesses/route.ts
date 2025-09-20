import { NextRequest, NextResponse } from 'next/server'
import { GGRPDatabase } from '@/lib/database'
import { withAuth } from '@/lib/auth'

async function getBusinessesHandler(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '50')
    const offset = (page - 1) * limit
    
    const businesses = await GGRPDatabase.getBusinesses(limit, offset)
    
    // Get total count
    const [{ count: total }] = await GGRPDatabase.query('SELECT COUNT(*) as count FROM business_entity')
    
    return NextResponse.json({
      success: true,
      data: {
        items: businesses,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Businesses API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch businesses' },
      { status: 500 }
    )
  }
}

async function postBusinessesHandler(request: NextRequest & { admin: any }) {
  try {
    const body = await request.json()
    const { action, businessId, ...data } = body
    const adminName = request.admin.login
    
    switch (action) {
      case 'transfer':
        await GGRPDatabase.update(
          'business_entity',
          { userId: data.newOwnerId },
          'id = ?',
          [businessId]
        )
        await GGRPDatabase.logAdminAction(
          adminName,
          'TRANSFER_BUSINESS',
          `Business ID: ${businessId}`,
          `Transferred to user ID: ${data.newOwnerId}`
        )
        break
      
      case 'updateMoney':
        await GGRPDatabase.update(
          'business_entity',
          { money: data.amount },
          'id = ?',
          [businessId]
        )
        await GGRPDatabase.logAdminAction(
          adminName,
          'UPDATE_BUSINESS_MONEY',
          `Business ID: ${businessId}`,
          `Set money to ${data.amount}`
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
    console.error('Businesses API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(getBusinessesHandler)
export const POST = withAuth(postBusinessesHandler)
