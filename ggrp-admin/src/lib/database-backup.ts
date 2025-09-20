import mysql from 'mysql2/promise'

// Main database configuration
const mainDbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ggrp',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}

// Logs database configuration
const logsDbConfig = {
  host: process.env.LOGS_DB_HOST || 'localhost',
  user: process.env.LOGS_DB_USER || 'root',
  password: process.env.LOGS_DB_PASSWORD || '',
  database: process.env.LOGS_DB_NAME || 'ggrp_logs',
  port: parseInt(process.env.LOGS_DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
}

// Create connection pools
export const mainPool = mysql.createPool(mainDbConfig)
export const logsPool = mysql.createPool(logsDbConfig)

// Database helper functions
export class Database {
  static async query<T = any>(sql: string, params?: any[], useLogsDb = false): Promise<T[]> {
    try {
      const pool = useLogsDb ? logsPool : mainPool
      const [rows] = await pool.execute(sql, params)
      return rows as T[]
    } catch (error) {
      console.error('Database query error:', error)
      throw error
    }
  }

  static async queryFirst<T = any>(sql: string, params?: any[], useLogsDb = false): Promise<T | null> {
    const rows = await this.query<T>(sql, params, useLogsDb)
    return rows.length > 0 ? rows[0] : null
  }

  static async insert(table: string, data: Record<string, any>, useLogsDb = false): Promise<number> {
    const columns = Object.keys(data).join(', ')
    const placeholders = Object.keys(data).map(() => '?').join(', ')
    const values = Object.values(data)
    
    const sql = `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`
    const pool = useLogsDb ? logsPool : mainPool
    const [result] = await pool.execute(sql, values) as any[]
    return result.insertId
  }

  static async update(
    table: string, 
    data: Record<string, any>, 
    where: string, 
    whereParams?: any[],
    useLogsDb = false
  ): Promise<number> {
    const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ')
    const values = [...Object.values(data), ...(whereParams || [])]
    
    const sql = `UPDATE ${table} SET ${setClause} WHERE ${where}`
    const pool = useLogsDb ? logsPool : mainPool
    const [result] = await pool.execute(sql, values) as any[]
    return result.affectedRows
  }

  static async delete(table: string, where: string, whereParams?: any[], useLogsDb = false): Promise<number> {
    const sql = `DELETE FROM ${table} WHERE ${where}`
    const pool = useLogsDb ? logsPool : mainPool
    const [result] = await pool.execute(sql, whereParams) as any[]
    return result.affectedRows
  }
}

// Specific database operations for GGRP
export class GGRPDatabase extends Database {
  // Admin authentication with proper GGRP schema
  static async authenticateAdmin(login: string): Promise<any | null> {
    // Get account and associated user data
    const admin = await this.queryFirst(
      `SELECT a.*, u.admin_level, u.rp_name, u.admin_name, u.ban_end as user_ban_end,
              u.ban_admin as user_ban_admin, u.ban_reason as user_ban_reason
       FROM account_entity a
       LEFT JOIN user_entity u ON a.id = u.accountId
       WHERE a.login = ?`,
      [login]
    )
    
    if (!admin) {
      return null
    }
    
    // Check if user has admin privileges (level 8+)
    const minLevel = parseInt(process.env.ADMIN_MIN_LEVEL || '8')
    if (!admin.admin_level || admin.admin_level < minLevel) {
      return null
    }
    
    // Check account ban
    if (admin.ban_end && Date.now() < admin.ban_end * 1000) {
      return null
    }
    
    // Check user ban
    if (admin.user_ban_end && Date.now() < admin.user_ban_end * 1000) {
      return null
    }
    
    return admin
  }

  static async getAdminByLogin(login: string) {
    return this.queryFirst(
      `SELECT a.id, a.login, a.email, a.social_name, u.admin_level, u.rp_name, u.admin_name
       FROM account_entity a
       LEFT JOIN user_entity u ON a.id = u.accountId
       WHERE a.login = ? AND u.admin_level >= ?`,
      [login, parseInt(process.env.ADMIN_MIN_LEVEL || '8')]
    )
  }

  // Player operations using correct GGRP schema
  static async getPlayers(limit = 50, offset = 0, search = '') {
    let query = `
      SELECT a.id, a.login, a.email, a.social_name, a.ip, a.ban_end, a.ban_admin, a.ban_reason,
             a.donate, a.playtimecar, a.lucky_wheel, a.social_id,
             u.rp_name, u.admin_level, u.level, u.money, u.bank_money, u.fraction, u.rank,
             u.online, u.date_reg, u.date_auth, u.played_time, u.ban_end as user_ban_end,
             u.ban_admin as user_ban_admin, u.ban_reason as user_ban_reason
      FROM account_entity a
      LEFT JOIN user_entity u ON a.id = u.accountId
    `
    const params: any[] = []
    
    if (search) {
      query += ` WHERE a.login LIKE ? OR a.email LIKE ? OR a.social_name LIKE ? OR u.rp_name LIKE ?`
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`)
    }
    
    query += ` ORDER BY a.id DESC LIMIT ? OFFSET ?`
    params.push(limit, offset)
    
    return this.query(query, params)
  }

  static async getPlayersCount(search = '') {
    let query = `
      SELECT COUNT(*) as total 
      FROM account_entity a
      LEFT JOIN user_entity u ON a.id = u.accountId
    `
    const params: any[] = []
    
    if (search) {
      query += ` WHERE a.login LIKE ? OR a.email LIKE ? OR a.social_name LIKE ? OR u.rp_name LIKE ?`
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`)
    }
    
    const result = await this.queryFirst(query, params)
    return result?.total || 0
  }

  static async getPlayerById(id: number) {
    return this.queryFirst(
      `SELECT a.*, u.*
       FROM account_entity a
       LEFT JOIN user_entity u ON a.id = u.accountId
       WHERE a.id = ?`,
      [id]
    )
  }

  static async banPlayer(id: number, adminName: string, reason: string, duration: number) {
    const banEnd = Math.floor(Date.now() / 1000) + duration
    
    // Ban in both account and user tables
    await this.update(
      'account_entity',
      { ban_end: banEnd, ban_admin: 1, ban_reason: reason }, // admin ID would be actual admin ID
      'id = ?',
      [id]
    )
    
    await this.update(
      'user_entity',
      { ban_end: banEnd, ban_admin: 1, ban_reason: reason },
      'accountId = ?',
      [id]
    )
    
    // Log the ban action
    await this.logAdminAction(adminName, 'BAN_PLAYER', `Player ID: ${id}`, reason)
  }

  // Server statistics using real GGRP data
  static async getServerStats() {
    try {
      // Get total players count
      const totalPlayersResult = await this.queryFirst(
        `SELECT COUNT(*) as total FROM account_entity`
      )
      const totalPlayers = totalPlayersResult?.total || 0

      // Get online players count (assuming online field exists)
      const onlinePlayersResult = await this.queryFirst(
        `SELECT COUNT(*) as online FROM user_entity WHERE online = 1`
      )
      const onlinePlayers = onlinePlayersResult?.online || 0

      // Get total vehicles count
      const totalVehiclesResult = await this.queryFirst(
        `SELECT COUNT(*) as total FROM vehicle_entity`
      )
      const totalVehicles = totalVehiclesResult?.total || 0

      // Get active businesses count (businesses with owners)
      const activeBusinessesResult = await this.queryFirst(
        `SELECT COUNT(*) as active FROM business_entity WHERE userId IS NOT NULL AND userId > 0`
      )
      const activeBusinesses = activeBusinessesResult?.active || 0

      // Get total money in circulation
      const totalMoneyResult = await this.queryFirst(
        `SELECT SUM(u.money + u.bank_money) as total_money FROM user_entity u WHERE u.money IS NOT NULL`
      )
      const totalMoney = totalMoneyResult?.total_money || 0

      // Get recent registrations (last 24 hours)
      const recentRegistrationsResult = await this.queryFirst(
        `SELECT COUNT(*) as recent FROM account_entity WHERE createdAt >= DATE_SUB(NOW(), INTERVAL 24 HOUR)`
      )
      const recentRegistrations = recentRegistrationsResult?.recent || 0

      return {
        onlinePlayers,
        totalPlayers,
        totalVehicles,
        activeBusinesses,
        totalMoney,
        recentRegistrations,
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.error('Error fetching server stats:', error)
      return {
        onlinePlayers: 0,
        totalPlayers: 0,
        totalVehicles: 0,
        activeBusinesses: 0,
        totalMoney: 0,
        recentRegistrations: 0,
        timestamp: new Date().toISOString()
      }
    }
  }

  // Get recent activity from logs
  static async getRecentActivity(limit = 10) {
    try {
      const activities = await this.query(
        `SELECT l.id, l.type, l.text, l.createdAt, l.userId,
                a.login as admin_login, u.rp_name as admin_name
         FROM logs_entity l
         LEFT JOIN account_entity a ON l.userId = a.id
         LEFT JOIN user_entity u ON a.id = u.accountId
         WHERE l.type IN ('admin', 'player', 'vehicle', 'business')
         ORDER BY l.createdAt DESC
         LIMIT ?`,
        [limit],
        true // use logs database
      )

      return activities.map(activity => ({
        id: activity.id,
        admin: activity.admin_name || activity.admin_login || 'System',
        action: activity.text || activity.type,
        time: this.formatTimeAgo(activity.createdAt),
        timestamp: activity.createdAt
      }))
    } catch (error) {
      console.error('Error fetching recent activity:', error)
      return []
    }
  }

  // Get online players with details
  static async getOnlinePlayers() {
    try {
      const players = await this.query(
        `SELECT a.id, a.login, a.ip, u.rp_name, u.level, u.money, u.bank_money, 
                u.fraction, u.rank, u.admin_level, u.played_time, u.date_auth
         FROM account_entity a
         INNER JOIN user_entity u ON a.id = u.accountId
         WHERE u.online = 1
         ORDER BY u.level DESC`
      )

      return players.map(player => ({
        id: player.id,
        login: player.login,
        name: player.rp_name,
        level: player.level,
        money: player.money,
        bankMoney: player.bank_money,
        faction: player.fraction,
        rank: player.rank,
        adminLevel: player.admin_level,
        playedTime: player.played_time,
        ip: player.ip,
        lastAuth: player.date_auth
      }))
    } catch (error) {
      console.error('Error fetching online players:', error)
      return []
    }
  }

  // Get vehicles with ownership info
  static async getVehicles(limit = 100, offset = 0) {
    try {
      const vehicles = await this.query(
        `SELECT v.id, v.model, v.owner, v.position, v.number, v.fuel, v.mileage,
                v.price, v.locked, v.engine, v.createdAt,
                u.rp_name as owner_name, a.login as owner_login
         FROM vehicle_entity v
         LEFT JOIN user_entity u ON v.owner = u.id
         LEFT JOIN account_entity a ON u.accountId = a.id
         ORDER BY v.id DESC
         LIMIT ? OFFSET ?`,
        [limit, offset]
      )

      return vehicles.map(vehicle => ({
        id: vehicle.id,
        model: vehicle.model,
        owner: vehicle.owner,
        ownerName: vehicle.owner_name || 'None',
        ownerLogin: vehicle.owner_login || 'None',
        position: vehicle.position ? JSON.parse(vehicle.position) : null,
        numberPlate: vehicle.number,
        fuel: vehicle.fuel || 0,
        mileage: vehicle.mileage || 0,
        price: vehicle.price || 0,
        locked: vehicle.locked || false,
        engine: vehicle.engine || false,
        createdAt: vehicle.createdAt
      }))
    } catch (error) {
      console.error('Error fetching vehicles:', error)
      return []
    }
  }

  // Get businesses with details
  static async getBusinesses() {
    try {
      const businesses = await this.query(
        `SELECT b.id, b.name, b.type, b.sub_type, b.userId, b.money, b.tax,
                b.price, b.upgrade, b.positions_data,
                u.rp_name as owner_name, a.login as owner_login
         FROM business_entity b
         LEFT JOIN user_entity u ON b.userId = u.id
         LEFT JOIN account_entity a ON u.accountId = a.id
         ORDER BY b.id ASC`
      )

      return businesses.map(business => ({
        id: business.id,
        name: business.name,
        type: business.type,
        subType: business.sub_type,
        owner: business.userId,
        ownerName: business.owner_name || 'None',
        ownerLogin: business.owner_login || 'None',
        money: business.money || 0,
        tax: business.tax || 0,
        price: business.price || 0,
        upgrade: business.upgrade || 0,
        positions: business.positions_data ? JSON.parse(business.positions_data) : null
      }))
    } catch (error) {
      console.error('Error fetching businesses:', error)
      return []
    }
  }

  // Helper function to format time ago
  private static formatTimeAgo(date: string | Date): string {
    const now = new Date()
    const past = new Date(date)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }
    await this.logAdminAction(adminName, 'BAN_PLAYER', `Player ID: ${id}`, reason)
  }

  static async unbanPlayer(id: number, adminName: string) {
    // Unban from both tables
    await this.update(
      'account_entity',
      { ban_end: 0, ban_admin: 0, ban_reason: null },
      'id = ?',
      [id]
    )
    
    await this.update(
      'user_entity',
      { ban_end: 0, ban_admin: 0, ban_reason: null },
      'accountId = ?',
      [id]
    )
    
    await this.logAdminAction(adminName, 'UNBAN_PLAYER', `Player ID: ${id}`)
  }

  static async updatePlayerMoney(id: number, amount: number, adminName: string) {
    // Update money in user_entity table
    await this.update(
      'user_entity',
      { money: amount },
      'accountId = ?',
      [id]
    )
    
    await this.logAdminAction(adminName, 'UPDATE_MONEY', `Player ID: ${id}`, `Set money to ${amount}`)
  }

  static async updatePlayerBankMoney(id: number, amount: number, adminName: string) {
    // Update bank money in user_entity table
    await this.update(
      'user_entity',
      { bank_money: amount },
      'accountId = ?',
      [id]
    )
    
    await this.logAdminAction(adminName, 'UPDATE_BANK_MONEY', `Player ID: ${id}`, `Set bank money to ${amount}`)
  }

  static async setPlayerAdminLevel(id: number, level: number, adminName: string) {
    // Update admin level in user_entity table
    await this.update(
      'user_entity',
      { admin_level: level },
      'accountId = ?',
      [id]
    )
    
    await this.logAdminAction(adminName, 'SET_ADMIN_LEVEL', `Player ID: ${id}`, `Set admin level to ${level}`)
  }

  // Vehicle operations
  static async getVehicles(limit = 50, offset = 0) {
    return this.query(
      `SELECT v.*, a.login as owner_name 
       FROM vehicle_entity v 
       LEFT JOIN account_entity a ON v.userId = a.id 
       ORDER BY v.id DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )
  }

  // Business operations
  static async getBusinesses(limit = 50, offset = 0) {
    return this.query(
      `SELECT b.*, a.login as owner_name 
       FROM business_entity b 
       LEFT JOIN account_entity a ON b.userId = a.id 
       ORDER BY b.id DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )
  }

  // House operations
  static async getHouses(limit = 50, offset = 0) {
    return this.query(
      `SELECT h.*, a.login as owner_name 
       FROM house_entity h 
       LEFT JOIN account_entity a ON h.userId = a.id 
       ORDER BY h.id DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )
  }

  // Faction operations
  static async getFactions(limit = 50, offset = 0) {
    return this.query(
      `SELECT * FROM faction_entity 
       ORDER BY id DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )
  }

  // Admin logging to logs database
  static async logAdminAction(adminName: string, action: string, target?: string, reason?: string) {
    const timestamp = Math.floor(Date.now() / 1000)
    return this.insert('log_entity', {
      text: `${action}: ${target || 'N/A'} - ${reason || 'No reason'}`,
      type: 'ADMIN_ACTION',
      userId: 0, // Admin ID would go here
      target: 0,
      time: timestamp
    }, true) // Use logs database
  }

  // Get admin logs from logs database
  static async getAdminLogs(limit = 50, offset = 0) {
    return this.query(
      `SELECT * FROM log_entity 
       WHERE type = 'ADMIN_ACTION' 
       ORDER BY time DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset],
      true // Use logs database
    )
  }

  // Get inventory logs
  static async getInventoryLogs(limit = 50, offset = 0) {
    return this.query(
      `SELECT * FROM inventory_log_entity 
       ORDER BY time DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset],
      true // Use logs database
    )
  }

  // Get family logs
  static async getFamilyLogs(limit = 50, offset = 0) {
    return this.query(
      `SELECT * FROM log_family_entity 
       ORDER BY time DESC 
       LIMIT ? OFFSET ?`,
      [limit, offset],
      true // Use logs database
    )
  }

  // Server stats
  static async getServerStats() {
    const [playerCount] = await this.query('SELECT COUNT(*) as count FROM account_entity')
    const [vehicleCount] = await this.query('SELECT COUNT(*) as count FROM vehicle_entity')
    const [businessCount] = await this.query('SELECT COUNT(*) as count FROM business_entity')
    const [houseCount] = await this.query('SELECT COUNT(*) as count FROM house_entity')
    const [factionCount] = await this.query('SELECT COUNT(*) as count FROM faction_entity')
    
    // Get online players count (this would normally come from game server)
    const onlinePlayersCount = await this.getOnlinePlayersCount()
    
    return {
      totalPlayers: playerCount.count,
      onlinePlayers: onlinePlayersCount,
      totalVehicles: vehicleCount.count,
      activeBusinesses: businessCount.count,
      totalHouses: houseCount.count,
      totalFactions: factionCount.count,
      serverRevenue: await this.calculateServerRevenue(),
    }
  }

  private static async getOnlinePlayersCount(): Promise<number> {
    // This would typically come from the game server or a session table
    // For now, return a mock value
    return Math.floor(Math.random() * 300) + 50
  }

  private static async calculateServerRevenue(): Promise<number> {
    // Calculate total donations/revenue
    const result = await this.queryFirst('SELECT SUM(donate) as total FROM account_entity')
    return result?.total || 0
  }

  // Recent activity (mock data - would come from game server events)
  static async getRecentActivity(limit = 10) {
    // This is mock data - in production, this would come from game server events
    return [
      { id: 1, player: 'John_Doe', action: 'Purchased vehicle', timestamp: new Date() },
      { id: 2, player: 'Jane_Smith', action: 'Joined faction', timestamp: new Date() },
      { id: 3, player: 'Mike_Johnson', action: 'Bought house', timestamp: new Date() },
      { id: 4, player: 'Sarah_Wilson', action: 'Started business', timestamp: new Date() },
    ]
  }
}
