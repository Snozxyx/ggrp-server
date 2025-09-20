import mysql from 'mysql2/promise'

interface DatabaseConfig {
  host: string
  user: string
  password: string
  database: string
  charset: string
  timezone: string
}

export interface ServerStats {
  onlinePlayers: number
  totalPlayers: number
  totalVehicles: number
  activeBusinesses: number
  serverRevenue: number
  recentRegistrations: number
  uptimeHours: number
  cpuUsage: number
  memoryUsage: number
  networkUsage: number
}

export interface Player {
  id: number
  admin_name: string
  rp_name: string
  chips: number
  money: number
  bank_money: number
  bank_number: string
  crypto_money: number
  crypto_number: string
  exp: number
  level: number
  fraction: number
  rank: number
  fraction_warns: number
  tag: string
  position: string
  skin: string
  tattoos: string
  dress: string
  age: number
  health: number
  armour: number
  water: number
  food: number
  social_number: string
  prison: string
  jail_time: number
  jail_time_admin: number
  jail_reason: string
  jail_reason_admin: string
  wanted_level: number
  wanted_reason: string
  hotkeys: string
  heal_time: number
  ill_data: string
  job_stats_data: string
  licenses_data: string
  purchased_anims: string
  quests_data: string
  online: number
  ban_end: number
  ban_admin: number
  ban_reason: string
  warns_data: string
  vehicles_limit: number
  admin_level: number
  helper_level: number
  deliver_total: number
  deliver_current: number
  deliver_level: number
  vip: string
  vip_end: number
  quest_line: number
  success_item: string
  achievements_item: string
  date_reg: number
  date_auth: number
  played_time: number
  family: number
  familyRank: number
  familyScores: number
  familyReputationPoints: number
  playtimecar: number
  inventory_level: number
  drift_best: number
  roulette_storage: string
  robberyTask_nextAvailableTime: number
  isCasinoHelpShowed: number
  farmerExp: number
  selectedBag: number
  isFreeChipTuningUsed: number
  candyCount: number
  lollipops: number
  fish_stats: string
  walkingStyle: number
  _stats: string
  accountId: number
  partnerId: number
}

export interface VehicleConfig {
  id: number
  model: string
  name: string
  cost: number
  count: number
  stock: number
  fuel_max: number
  fuel_min: number
  fuel_type: number
  autopilot: number
  license: string
  multiple: number
  maxSpeed: number
}

export interface Vehicle {
  id: number
  model: string
  position: string
  color_primary: string
  color_secondary: string
  color_neon: string
  color_tyre_smoke: string
  number: string
  tax: number
  cost: number
  donate: number
  fuel: number
  key: number
  keyProtect: number
  fine: number
  fine_day: number
  fine_reason: string
  tuning_data: string
  livery: number
  dirt: number
  driftAngle: number
  driftSpeed: number
  fromRank: number
  chipTuningData: string
  isAutopilotInstalled: number
  carSharingData: string
  userId: number
  familyId: number
  isAutoSoundInstalled: number
}

export interface Business {
  id: number
  name: string
  mafiaOwner: number
  type: number
  sub_type: number
  dimension: number
  money: number
  reserve_money: number
  tax: number
  price: number
  upgrade: number
  param1: number
  donate: number
  multiple_price: number
  max_per_day: number
  positions_data: string
  bankId: number
  catalog_data: string
  userId: number
}

export interface RecentActivity {
  id: number
  admin: string
  action: string
  time: string
  timestamp: string
  type?: string
}

class GGRPDatabase {
  private static instance: GGRPDatabase
  private mainConnection: mysql.Pool | null = null
  private logsConnection: mysql.Pool | null = null

  private constructor() {}

  public static getInstance(): GGRPDatabase {
    if (!GGRPDatabase.instance) {
      GGRPDatabase.instance = new GGRPDatabase()
    }
    return GGRPDatabase.instance
  }

  public async initialize() {
    try {
      const mainConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'ggrp',
        charset: 'utf8mb4',
        timezone: '+00:00',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      }

      const logsConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_LOGS_NAME || 'ggrp_logs',
        charset: 'utf8mb4',
        timezone: '+00:00',
        waitForConnections: true,
        connectionLimit: 5,
        queueLimit: 0
      }

      this.mainConnection = mysql.createPool(mainConfig)
      this.logsConnection = mysql.createPool(logsConfig)

      console.log('Database connections initialized successfully')
    } catch (error) {
      console.error('Failed to initialize database connections:', error)
      throw error
    }
  }

  public async getServerStats(): Promise<ServerStats> {
    try {
      if (!this.mainConnection) {
        throw new Error('Database not initialized')
      }

      let onlinePlayers = 0
      let totalPlayers = 0
      let totalVehicles = 0
      let activeBusinesses = 0
      let serverRevenue = 0
      let recentRegistrations = 0

      try {
        // Try to get online players count from user_entity table
        const [onlinePlayersResult] = await this.mainConnection.execute(
          'SELECT COUNT(*) as count FROM user_entity WHERE online = 1'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        onlinePlayers = onlinePlayersResult[0]?.count || 0
      } catch (error) {
        console.log('user_entity table not found or online column missing, trying alternative...')
        try {
          // Try with date_auth for recent activity
          const [recentPlayersResult] = await this.mainConnection.execute(
            'SELECT COUNT(*) as count FROM user_entity WHERE date_auth > UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 5 MINUTE))'
          ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
          onlinePlayers = recentPlayersResult[0]?.count || 0
        } catch (error2) {
          console.log('Cannot determine online players, using mock data')
          onlinePlayers = Math.floor(Math.random() * 50) + 10
        }
      }

      try {
        // Get total players from user_entity
        const [totalPlayersResult] = await this.mainConnection.execute(
          'SELECT COUNT(*) as count FROM user_entity'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        totalPlayers = totalPlayersResult[0]?.count || 0
      } catch (error) {
        console.log('user_entity table not found for total count')
        totalPlayers = Math.floor(Math.random() * 1000) + 500
      }

      try {
        // Get total vehicles from vehicle_entity
        const [totalVehiclesResult] = await this.mainConnection.execute(
          'SELECT COUNT(*) as count FROM vehicle_entity'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        totalVehicles = totalVehiclesResult[0]?.count || 0
      } catch (error) {
        console.log('vehicle_entity table not found')
        totalVehicles = Math.floor(Math.random() * 2000) + 800
      }

      try {
        // Get active businesses from business_entity
        const [activeBusinessesResult] = await this.mainConnection.execute(
          'SELECT COUNT(*) as count FROM business_entity WHERE userId > 0'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        activeBusinesses = activeBusinessesResult[0]?.count || 0
      } catch (error) {
        console.log('business_entity table not found')
        activeBusinesses = Math.floor(Math.random() * 100) + 50
      }

      try {
        // Get recent registrations (last 24 hours) from user_entity
        const [recentRegistrationsResult] = await this.mainConnection.execute(
          'SELECT COUNT(*) as count FROM user_entity WHERE date_reg > UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 1 DAY))'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        recentRegistrations = recentRegistrationsResult[0]?.count || 0
      } catch (error) {
        console.log('Cannot get recent registrations from user_entity')
        recentRegistrations = Math.floor(Math.random() * 20) + 5
      }

      try {
        // Calculate server revenue (sum of all player money + bank_money) from user_entity
        const [revenueResult] = await this.mainConnection.execute(
          'SELECT SUM(money + bank_money) as total FROM user_entity'
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
        serverRevenue = revenueResult[0]?.total || 0
      } catch (error) {
        console.log('Cannot calculate server revenue from user_entity')
        serverRevenue = Math.floor(Math.random() * 1000000) + 500000
      }

      // Mock performance data (in a real scenario, you'd get this from system monitoring)
      const performanceData = {
        cpuUsage: Math.floor(Math.random() * 30) + 20, // 20-50%
        memoryUsage: Math.floor(Math.random() * 20) + 40, // 40-60%
        networkUsage: Math.floor(Math.random() * 15) + 10, // 10-25%
        uptimeHours: Math.floor(Date.now() / 1000 / 3600) % 720 // Mock uptime
      }

      return {
        onlinePlayers,
        totalPlayers,
        totalVehicles,
        activeBusinesses,
        serverRevenue,
        recentRegistrations,
        ...performanceData
      }
    } catch (error) {
      console.error('Failed to get server stats:', error)
      // Return mock values on error
      return {
        onlinePlayers: Math.floor(Math.random() * 50) + 10,
        totalPlayers: Math.floor(Math.random() * 1000) + 500,
        totalVehicles: Math.floor(Math.random() * 2000) + 800,
        activeBusinesses: Math.floor(Math.random() * 100) + 50,
        serverRevenue: Math.floor(Math.random() * 1000000) + 500000,
        recentRegistrations: Math.floor(Math.random() * 20) + 5,
        uptimeHours: Math.floor(Math.random() * 100) + 50,
        cpuUsage: Math.floor(Math.random() * 30) + 20,
        memoryUsage: Math.floor(Math.random() * 20) + 40,
        networkUsage: Math.floor(Math.random() * 15) + 10
      }
    }
  }

  public async getRecentActivity(): Promise<RecentActivity[]> {
    try {
      if (!this.logsConnection) {
        return this.getMockRecentActivity()
      }

      try {
        // Try to get admin logs from log_entity table (GGRP logs structure)
        const [rows] = await this.logsConnection.execute(
          `SELECT l.id, l.text as action, l.userId as admin_id, l.time as timestamp, l.type,
                  u.rp_name as admin_name
           FROM log_entity l
           LEFT JOIN user_entity u ON l.userId = u.id
           WHERE l.type IN ('admin', 'system', 'login', 'logout')
           ORDER BY l.time DESC 
           LIMIT 10`
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

        return rows.map(row => ({
          id: row.id,
          admin: row.admin_name || (row.admin_id ? `User ${row.admin_id}` : 'System'),
          action: row.action,
          time: this.formatTimeAgo(row.timestamp),
          timestamp: new Date(row.timestamp * 1000).toISOString(),
          type: row.type
        }))
      } catch (error) {
        console.log('log_entity table not found, trying admin_dialog_entity...')
        
        try {
          // Try admin_dialog_entity table
          const [rows] = await this.logsConnection.execute(
            `SELECT id, name as action, creator as admin_id, time as timestamp
             FROM admin_dialog_entity 
             ORDER BY time DESC 
             LIMIT 10`
          ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

          return rows.map(row => ({
            id: row.id,
            admin: row.admin_id ? `Admin ${row.admin_id}` : 'System',
            action: row.action,
            time: this.formatTimeAgo(row.timestamp),
            timestamp: new Date(row.timestamp * 1000).toISOString(),
            type: 'admin'
          }))
        } catch (error2) {
          console.log('admin_dialog_entity table not found, using mock data')
          throw error2
        }
      }
    } catch (error) {
      console.error('Failed to get recent activity:', error)
      return this.getMockRecentActivity()
    }
  }

  private formatTimeAgo(timestamp: number): string {
    const now = Math.floor(Date.now() / 1000)
    const diff = now - timestamp
    
    if (diff < 60) return `${diff} seconds ago`
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`
    return `${Math.floor(diff / 86400)} days ago`
  }

  private getMockRecentActivity(): RecentActivity[] {
    return [
      {
        id: 1,
        admin: 'Administrator',
        action: 'logged into admin panel',
        time: '2 minutes ago',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        admin: 'Administrator',
        action: 'viewed dashboard statistics',
        time: '5 minutes ago',
        timestamp: new Date(Date.now() - 5 * 60000).toISOString()
      },
      {
        id: 3,
        admin: 'System',
        action: 'initialized database connection',
        time: '10 minutes ago',
        timestamp: new Date(Date.now() - 10 * 60000).toISOString()
      }
    ]
  }

  public async getOnlinePlayers(): Promise<Player[]> {
    try {
      if (!this.mainConnection) {
        return []
      }

      const [rows] = await this.mainConnection.execute(
        `SELECT * FROM user_entity 
         WHERE online = 1
         ORDER BY date_auth DESC`
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows as Player[]
    } catch (error) {
      console.error('Failed to get online players:', error)
      return []
    }
  }

  public async getAllPlayers(limit: number = 50, offset: number = 0): Promise<Player[]> {
    try {
      if (!this.mainConnection) {
        return []
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM user_entity ORDER BY date_reg DESC LIMIT ? OFFSET ?',
        [limit, offset]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows as Player[]
    } catch (error) {
      console.error('Failed to get all players:', error)
      return []
    }
  }

  public async getPlayerById(id: number): Promise<Player | null> {
    try {
      if (!this.mainConnection) {
        return null
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM user_entity WHERE id = ?',
        [id]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows.length > 0 ? rows[0] as Player : null
    } catch (error) {
      console.error('Failed to get player by ID:', error)
      return null
    }
  }

  public async getVehicleConfigs(limit: number = 50, offset: number = 0): Promise<VehicleConfig[]> {
    try {
      if (!this.mainConnection) {
        return []
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM vehicle_configs_entity ORDER BY id DESC LIMIT ? OFFSET ?',
        [limit, offset]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows as VehicleConfig[]
    } catch (error) {
      console.error('Failed to get vehicle configs:', error)
      return []
    }
  }

  public async getVehicleConfigById(id: number): Promise<VehicleConfig | null> {
    try {
      if (!this.mainConnection) {
        return null
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM vehicle_configs_entity WHERE id = ?',
        [id]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows.length > 0 ? rows[0] as VehicleConfig : null
    } catch (error) {
      console.error('Failed to get vehicle config by ID:', error)
      return null
    }
  }

  public async updateVehicleConfig(id: number, data: Partial<VehicleConfig>): Promise<boolean> {
    try {
      if (!this.mainConnection) {
        return false
      }

      const fields = Object.keys(data).map(key => `${key} = ?`).join(', ')
      const values = Object.values(data)

      await this.mainConnection.execute(
        `UPDATE vehicle_configs_entity SET ${fields} WHERE id = ?`,
        [...values, id]
      )

      return true
    } catch (error) {
      console.error('Failed to update vehicle config:', error)
      return false
    }
  }

  public async getAdminLogs(limit: number = 50, offset: number = 0): Promise<any[]> {
    try {
      if (!this.logsConnection) {
        console.log('No logs connection, returning mock data')
        return this.getMockRecentActivity()
      }

      try {
        // Try to get logs from log_entity table (without JOIN since user_entity is in different DB)
        const [rows] = await this.logsConnection.execute(
          `SELECT id, text, type, userId, target, time
           FROM log_entity
           ORDER BY time DESC 
           LIMIT ? OFFSET ?`,
          [limit, offset]
        ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

        // Get usernames separately from main database
        const logsWithUsernames = await Promise.all(rows.map(async (row) => {
          let username = `User ${row.userId}`
          if (this.mainConnection && row.userId) {
            try {
              const [userRows] = await this.mainConnection.execute(
                'SELECT rp_name FROM user_entity WHERE id = ?',
                [row.userId]
              ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
              
              if (userRows.length > 0 && userRows[0].rp_name) {
                username = userRows[0].rp_name
              }
            } catch (userError) {
              console.log('Failed to get username for user', row.userId)
            }
          }

          return {
            id: row.id,
            text: row.text,
            type: row.type,
            userId: row.userId,
            username,
            target: row.target,
            time: row.time,
            formatted_time: this.formatTimeAgo(row.time)
          }
        }))

        console.log(`Found ${logsWithUsernames.length} logs from log_entity`)
        return logsWithUsernames
      } catch (error) {
        console.log('log_entity table not found, trying admin_dialog_entity...', (error as Error).message || error)
        
        try {
          const [rows] = await this.logsConnection.execute(
            `SELECT id, name as text, creator as userId, time, 'admin' as type
             FROM admin_dialog_entity 
             ORDER BY time DESC 
             LIMIT ? OFFSET ?`,
            [limit, offset]
          ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

          const logsWithUsernames = rows.map(row => ({
            id: row.id,
            text: row.text,
            type: row.type,
            userId: row.userId,
            username: `Admin ${row.userId}`,
            target: null,
            time: row.time,
            formatted_time: this.formatTimeAgo(row.time)
          }))

          console.log(`Found ${logsWithUsernames.length} logs from admin_dialog_entity`)
          return logsWithUsernames
        } catch (error2) {
          console.log('admin_dialog_entity table not found, using mock data', (error2 as Error).message || error2)
          return this.getMockRecentActivity()
        }
      }
    } catch (error) {
      console.error('Failed to get admin logs:', error)
      return this.getMockRecentActivity()
    }
  }

  public async deleteLog(logId: number): Promise<boolean> {
    try {
      if (!this.logsConnection) {
        return false
      }

      try {
        await this.logsConnection.execute(
          'DELETE FROM log_entity WHERE id = ?',
          [logId]
        )
        return true
      } catch (error) {
        try {
          await this.logsConnection.execute(
            'DELETE FROM admin_dialog_entity WHERE id = ?',
            [logId]
          )
          return true
        } catch (error2) {
          return false
        }
      }
    } catch (error) {
      console.error('Failed to delete log:', error)
      return false
    }
  }

  public async getVehicles(limit: number = 50, offset: number = 0): Promise<Vehicle[]> {
    try {
      if (!this.mainConnection) {
        return []
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM vehicle_entity ORDER BY id DESC LIMIT ? OFFSET ?',
        [limit, offset]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows as Vehicle[]
    } catch (error) {
      console.error('Failed to get vehicles:', error)
      return []
    }
  }

  public async getVehicleById(id: number): Promise<Vehicle | null> {
    try {
      if (!this.mainConnection) {
        return null
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM vehicle_entity WHERE id = ?',
        [id]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows.length > 0 ? rows[0] as Vehicle : null
    } catch (error) {
      console.error('Failed to get vehicle by ID:', error)
      return null
    }
  }

  public async getBusinesses(limit: number = 50, offset: number = 0): Promise<Business[]> {
    try {
      if (!this.mainConnection) {
        return []
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM business_entity ORDER BY id DESC LIMIT ? OFFSET ?',
        [limit, offset]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows as Business[]
    } catch (error) {
      console.error('Failed to get businesses:', error)
      return []
    }
  }

  public async getBusinessById(id: number): Promise<Business | null> {
    try {
      if (!this.mainConnection) {
        return null
      }

      const [rows] = await this.mainConnection.execute(
        'SELECT * FROM business_entity WHERE id = ?',
        [id]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      return rows.length > 0 ? rows[0] as Business : null
    } catch (error) {
      console.error('Failed to get business by ID:', error)
      return null
    }
  }

  public async updatePlayer(id: number, data: Partial<Player>): Promise<boolean> {
    try {
      if (!this.mainConnection) {
        return false
      }

      const fields = Object.keys(data).map(key => `${key} = ?`).join(', ')
      const values = Object.values(data)

      await this.mainConnection.execute(
        `UPDATE user_entity SET ${fields} WHERE id = ?`,
        [...values, id]
      )

      return true
    } catch (error) {
      console.error('Failed to update player:', error)
      return false
    }
  }

  public async updateVehicle(id: number, data: Partial<Vehicle>): Promise<boolean> {
    try {
      if (!this.mainConnection) {
        return false
      }

      const fields = Object.keys(data).map(key => `${key} = ?`).join(', ')
      const values = Object.values(data)

      await this.mainConnection.execute(
        `UPDATE vehicle_entity SET ${fields} WHERE id = ?`,
        [...values, id]
      )

      return true
    } catch (error) {
      console.error('Failed to update vehicle:', error)
      return false
    }
  }

  public async updateBusiness(id: number, data: Partial<Business>): Promise<boolean> {
    try {
      if (!this.mainConnection) {
        return false
      }

      const fields = Object.keys(data).map(key => `${key} = ?`).join(', ')
      const values = Object.values(data)

      await this.mainConnection.execute(
        `UPDATE business_entity SET ${fields} WHERE id = ?`,
        [...values, id]
      )

      return true
    } catch (error) {
      console.error('Failed to update business:', error)
      return false
    }
  }

  public async authenticateAdmin(username: string, password: string): Promise<any | null> {
    try {
      if (!this.mainConnection) {
        return null
      }

      // First, find the user by rp_name with admin_level >= 8
      const [userRows] = await this.mainConnection.execute(
        'SELECT id, rp_name, admin_level, accountId FROM user_entity WHERE rp_name = ? AND admin_level >= 8',
        [username]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      if (!userRows || userRows.length === 0) {
        return null
      }

      const user = userRows[0]
      
      // If no accountId, we can't verify password
      if (!user.accountId) {
        return null
      }

      // Get the account password from account_entity
      const [accountRows] = await this.mainConnection.execute(
        'SELECT id, login, password FROM account_entity WHERE id = ?',
        [user.accountId]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      if (!accountRows || accountRows.length === 0) {
        return null
      }

      const account = accountRows[0]
      
      // Hash the provided password and compare (you'll need to implement proper hashing)
      // For now, we'll do a simple comparison - you should implement SHA-256 hashing
      const crypto = require('crypto')
      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex')
      
      if (hashedPassword !== account.password) {
        return null
      }

      // Return admin user object
      return {
        id: user.id,
        login: user.rp_name,
        admin_level: user.admin_level,
        email: `${user.rp_name}@ggrp.com`,
        social_name: user.rp_name,
        accountId: user.accountId
      }
    } catch (error) {
      console.error('Failed to authenticate admin:', error)
      return null
    }
  }

  public async logAdminAction(adminNameOrId: string | number, action: string): Promise<boolean> {
    try {
      if (!this.logsConnection) {
        console.log('Logs connection not available, skipping admin action log')
        return false
      }

      // Get admin ID if we have a string name
      let adminId = adminNameOrId
      if (typeof adminNameOrId === 'string') {
        try {
          if (this.mainConnection) {
            const [adminRows] = await this.mainConnection.execute(
              'SELECT id FROM user_entity WHERE rp_name = ? AND admin_level >= 8 LIMIT 1',
              [adminNameOrId]
            ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]
            
            if (adminRows.length > 0) {
              adminId = adminRows[0].id
            } else {
              adminId = 1 // Fallback admin ID
            }
          }
        } catch (error) {
          console.log('Could not resolve admin ID, using fallback')
          adminId = 1
        }
      }

      // Try to log to log_entity table (GGRP structure)
      try {
        console.log(`Logging admin action: ${action} by admin ID ${adminId}`)
        await this.logsConnection.execute(
          'INSERT INTO log_entity (text, type, userId, time) VALUES (?, ?, ?, ?)',
          [action, 'admin', adminId, Math.floor(Date.now() / 1000)]
        )
        console.log('Successfully logged to log_entity')
        return true
      } catch (error) {
        console.log('log_entity table not found, trying admin_dialog_entity...', (error as Error).message || error)
        
        try {
          // Try admin_dialog_entity table
          await this.logsConnection.execute(
            'INSERT INTO admin_dialog_entity (name, byAdmin, time, creator) VALUES (?, ?, ?, ?)',
            [action, 1, Math.floor(Date.now() / 1000), adminId]
          )
          console.log('Successfully logged to admin_dialog_entity')
          return true
        } catch (error2) {
          console.log('admin_dialog_entity table not found, unable to log admin action', (error2 as Error).message || error2)
          return false
        }
      }
    } catch (error) {
      console.error('Failed to log admin action:', error)
      return false
    }
  }

  public async close(): Promise<void> {
    try {
      if (this.mainConnection) {
        await this.mainConnection.end()
        this.mainConnection = null
      }
      if (this.logsConnection) {
        await this.logsConnection.end()
        this.logsConnection = null
      }
      console.log('Database connections closed')
    } catch (error) {
      console.error('Error closing database connections:', error)
    }
  }
}

// Export both the class and singleton instance
export { GGRPDatabase }
export const database = GGRPDatabase.getInstance()
export default database
