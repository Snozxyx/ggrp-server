import { Server, Socket } from 'socket.io'
import { createServer } from 'http'

/**
 * Admin Panel Socket.IO Server
 * Provides real-time communication between GGRP server and admin panel
 */

const httpServer = createServer()
const adminIO = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"],
    credentials: true
  }
})

// Store connected admin clients
const connectedAdmins = new Map<string, any>()

adminIO.on('connection', (socket: Socket) => {
  console.log(`🔗 Admin Panel client connected: ${socket.id}`)

  // Admin authentication
  socket.on('admin:authenticate', async (token: string, callback: any) => {
    try {
      // Verify JWT token and get admin info
      // This would integrate with your authentication system
      const adminInfo = { id: 'admin1', name: 'Admin', level: 10 } // Mock for now
      
      connectedAdmins.set(socket.id, adminInfo)
      
      callback({ success: true, admin: adminInfo })
      console.log(`✅ Admin authenticated: ${adminInfo.name}`)
    } catch (error) {
      callback({ success: false, error: 'Authentication failed' })
    }
  })

  // Request server stats
  socket.on('admin:request:stats', (callback: any) => {
    // This would be handled by the admin panel integration
    const mockStats = {
      onlinePlayers: 247,
      totalPlayers: 15420,
      totalVehicles: 3840,
      activeBusinesses: 156,
      cpuUsage: 45.2,
      memoryUsage: 78.1,
      uptime: 86400
    }
    callback(mockStats)
  })

  // Request online players
  socket.on('admin:request:players', (callback: any) => {
    // This would call AdminPanelIntegration.getOnlinePlayersData()
    const mockPlayers = [
      {
        id: 1,
        name: 'John_Doe',
        level: 15,
        money: 25000,
        bank_money: 150000,
        position: { x: 1234.5, y: -567.8, z: 50.2 },
        ping: 45
      }
    ]
    callback(mockPlayers)
  })

  // Handle admin actions
  socket.on('admin:action:ban', (data: any, callback: any) => {
    const { playerId, reason, duration } = data
    console.log(`🚫 Admin ${connectedAdmins.get(socket.id)?.name} banning player ${playerId}`)
    
    // This would call the GGRP server admin system
    // AdminPanelIntegration.banPlayer(playerId, reason, duration)
    
    callback({ success: true })
  })

  socket.on('admin:action:teleport', (data: any, callback: any) => {
    const { playerId, targetId } = data
    console.log(`📍 Admin ${connectedAdmins.get(socket.id)?.name} teleporting`)
    
    callback({ success: true })
  })

  socket.on('admin:action:money', (data: any, callback: any) => {
    const { playerId, amount, type } = data
    console.log(`💰 Admin ${connectedAdmins.get(socket.id)?.name} setting money`)
    
    callback({ success: true })
  })

  // Handle disconnection
  socket.on('disconnect', () => {
    const admin = connectedAdmins.get(socket.id)
    if (admin) {
      console.log(`❌ Admin disconnected: ${admin.name}`)
      connectedAdmins.delete(socket.id)
    }
  })
})

// Broadcast functions for server events
export function broadcastToAdmins(event: string, data: any) {
  adminIO.emit(event, data)
}

export function broadcastServerStats(stats: any) {
  adminIO.emit('server:stats:update', stats)
}

export function broadcastPlayerUpdate(playerId: number, data: any) {
  adminIO.emit('player:update', { playerId, ...data })
}

// Start the Socket.IO server
const SOCKET_PORT = parseInt(process.env.SOCKET_PORT || '3001')
httpServer.listen(SOCKET_PORT, () => {
  console.log(`🚀 Admin Panel Socket.IO server running on port ${SOCKET_PORT}`)
})

export { adminIO, connectedAdmins }
