import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { GGRPDatabase } from './database'

export interface AdminUser {
  id: number
  login: string
  admin_level: number
  email?: string
  social_name?: string
}

export interface JWTPayload {
  adminId: number
  login: string
  admin_level: number
  iat?: number
  exp?: number
}

export class AuthService {
  private static readonly JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret'
  private static readonly TOKEN_EXPIRY = '24h'

  static async authenticateAdmin(login: string): Promise<AdminUser | null> {
    try {
      const admin = await GGRPDatabase.authenticateAdmin(login)
      if (!admin) {
        return null
      }

      // Check if admin level is sufficient
      const minLevel = parseInt(process.env.ADMIN_MIN_LEVEL || '8')
      if (admin.admin_level < minLevel) {
        return null
      }

      return {
        id: admin.id,
        login: admin.login,
        admin_level: admin.admin_level,
        email: admin.email,
        social_name: admin.social_name
      }
    } catch (error) {
      console.error('Authentication error:', error)
      return null
    }
  }

  static generateToken(admin: AdminUser): string {
    const payload: JWTPayload = {
      adminId: admin.id,
      login: admin.login,
      admin_level: admin.admin_level
    }

    return jwt.sign(payload, this.JWT_SECRET, { expiresIn: this.TOKEN_EXPIRY })
  }

  static verifyToken(token: string): JWTPayload | null {
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET) as JWTPayload
      return decoded
    } catch (error) {
      console.error('Token verification error:', error)
      return null
    }
  }

  static async validateAdminSession(token: string): Promise<AdminUser | null> {
    const payload = this.verifyToken(token)
    if (!payload) {
      return null
    }

    // Verify admin still exists and has required level
    const admin = await GGRPDatabase.getAdminByLogin(payload.login)
    if (!admin || admin.admin_level < parseInt(process.env.ADMIN_MIN_LEVEL || '8')) {
      return null
    }

    return admin
  }

  static async logAdminLogin(adminName: string, ip: string) {
    await GGRPDatabase.logAdminAction(
      adminName,
      'ADMIN_LOGIN',
      `IP: ${ip}`,
      'Admin panel login'
    )
  }

  static async logAdminLogout(adminName: string, ip: string) {
    await GGRPDatabase.logAdminAction(
      adminName,
      'ADMIN_LOGOUT',
      `IP: ${ip}`,
      'Admin panel logout'
    )
  }
}

// Middleware for API routes
export function withAuth(handler: Function) {
  return async (req: any, res: any) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '')
      
      if (!token) {
        return res.status(401).json({ success: false, error: 'No token provided' })
      }

      const admin = await AuthService.validateAdminSession(token)
      if (!admin) {
        return res.status(401).json({ success: false, error: 'Invalid or expired token' })
      }

      // Add admin info to request
      req.admin = admin
      
      return handler(req, res)
    } catch (error) {
      console.error('Auth middleware error:', error)
      return res.status(500).json({ success: false, error: 'Authentication error' })
    }
  }
}
