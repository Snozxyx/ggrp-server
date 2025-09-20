import { NextRequest, NextResponse } from 'next/server'
import { GGRPDatabase } from '@/lib/database'
import { withAuth } from '@/lib/auth'

async function getPlayersHandler(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '50')
    const search = url.searchParams.get('search') || ''
    
    const offset = (page - 1) * limit
    
    const players = await GGRPDatabase.getPlayers(limit, offset, search)
    const total = await GGRPDatabase.getPlayersCount(search)
    
    return NextResponse.json({
      success: true,
      data: {
        items: players,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Players API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch players' },
      { status: 500 }
    )
  }
}

async function postPlayersHandler(request: NextRequest & { admin: any }) {
  try {
    const body = await request.json()
    const { action, playerId, ...data } = body
    const adminName = request.admin.login
    
    switch (action) {
      case 'ban':
        await GGRPDatabase.banPlayer(
          playerId,
          adminName,
          data.reason,
          data.duration
        )
        break
      
      case 'unban':
        await GGRPDatabase.unbanPlayer(playerId, adminName)
        break
      
      case 'updateMoney':
        await GGRPDatabase.updatePlayerMoney(playerId, data.amount, adminName)
        break
      
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Players API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(getPlayersHandler)
export const POST = withAuth(postPlayersHandler)
