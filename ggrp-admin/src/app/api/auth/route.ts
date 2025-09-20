import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import database from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()
    
    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Username and password are required' },
        { status: 400 }
      )
    }

    // Initialize database connection
    await database.initialize()

    // For demo purposes, we'll use a simple check
    // In production, you'd want to check against your actual admin table
    if (username === 'admin' && password === 'admin123') {
      const admin = {
        id: 1,
        login: username,
        admin_level: 10,
        email: 'admin@ggrp.com',
        social_name: 'Administrator'
      }

      // Generate JWT token
      const token = jwt.sign(admin, process.env.JWT_SECRET || 'your-secret-key', {
        expiresIn: '24h'
      })

      // Log admin login
      await database.logAdminAction(admin.login, 'logged into admin panel')

      return NextResponse.json({
        success: true,
        data: {
          token,
          admin
        }
      })
    }

    // If not the demo admin, try to find in database
    // This would be where you'd implement actual database authentication
    // For now, return invalid credentials
    return NextResponse.json(
      { success: false, error: 'Invalid credentials' },
      { status: 401 }
    )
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
      try {
        const payload = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any
        if (payload) {
          // Log admin logout
          await database.initialize()
          await database.logAdminAction(payload.login, 'logged out of admin panel')
        }
      } catch (error) {
        // Token verification failed, but we still return success for logout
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
