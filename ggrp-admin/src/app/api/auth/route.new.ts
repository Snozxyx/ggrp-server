import { NextRequest, NextResponse } from 'next/server'
import { AuthService } from '@/lib/auth'
import { GGRPDatabase } from '@/lib/database'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { login, password } = await request.json()
    
    if (!login || !password) {
      return NextResponse.json(
        { success: false, error: 'Login and password are required' },
        { status: 400 }
      )
    }

    // Get account with password hash
    const accountQuery = await GGRPDatabase.queryFirst(
      `SELECT a.*, u.admin_level, u.rp_name, u.admin_name
       FROM account_entity a
       LEFT JOIN user_entity u ON a.id = u.accountId
       WHERE a.login = ?`,
      [login]
    )

    if (!accountQuery) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Verify password (GGRP might use plain text or different hashing)
    // For now, assuming direct comparison - update this based on GGRP's password handling
    const passwordMatch = accountQuery.password === password || 
                         await bcrypt.compare(password, accountQuery.password)

    if (!passwordMatch) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check admin level
    const minLevel = parseInt(process.env.ADMIN_MIN_LEVEL || '8')
    if (!accountQuery.admin_level || accountQuery.admin_level < minLevel) {
      return NextResponse.json(
        { success: false, error: 'Insufficient admin permissions' },
        { status: 403 }
      )
    }

    // Check for bans
    if (accountQuery.ban_end && Date.now() < accountQuery.ban_end * 1000) {
      return NextResponse.json(
        { success: false, error: 'Account is banned' },
        { status: 403 }
      )
    }

    const admin = {
      id: accountQuery.id,
      login: accountQuery.login,
      admin_level: accountQuery.admin_level,
      email: accountQuery.email,
      social_name: accountQuery.social_name,
      rp_name: accountQuery.rp_name,
      admin_name: accountQuery.admin_name
    }

    // Generate JWT token
    const token = AuthService.generateToken(admin)
    
    // Get client IP
    const ip = request.ip || 
               request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'

    // Log admin login
    await AuthService.logAdminLogin(admin.login, ip)

    return NextResponse.json({
      success: true,
      data: {
        token,
        admin
      }
    })
  } catch (error) {
    console.error('Login API error:', error)
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    
    if (token) {
      const payload = AuthService.verifyToken(token)
      if (payload) {
        // Get client IP
        const ip = request.ip || 
                   request.headers.get('x-forwarded-for') || 
                   request.headers.get('x-real-ip') || 
                   'unknown'

        // Log admin logout
        await AuthService.logAdminLogout(payload.login, ip)
      }
    }

    return NextResponse.json({ success: true, message: 'Logged out successfully' })
  } catch (error) {
    console.error('Logout API error:', error)
    return NextResponse.json(
      { success: false, error: 'Logout failed' },
      { status: 500 }
    )
  }
}
