# 🎮 GGRP Admin Panel Integration Guide

This guide will help you integrate the GGRP Admin Panel with your existing GGRP RageMP server.

## 📋 Prerequisites

- Node.js 18+ installed
- RageMP Server running
- MySQL/MariaDB with GGRP database
- Administrative access to the server

## 🚀 Quick Setup

### 1. Database Configuration

The admin panel is already configured to use your existing GGRP database. The settings are automatically synced from your `mysql.json`:

```json
{
    "host": "localhost",
    "db_user": "root", 
    "password": "",
    "database": "ggrp",
    "logs_database": "ggrp_logs"
}
```

### 2. Install Admin Panel Dependencies

```bash
cd ggrp-admin
npm install
```

### 3. Environment Configuration

The `.env` file is already configured to match your database settings. Verify these settings:

```env
# Database (matches mysql.json)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ggrp
DB_PORT=3306

# Logs Database  
LOGS_DB_HOST=localhost
LOGS_DB_USER=root
LOGS_DB_PASSWORD=
LOGS_DB_NAME=ggrp_logs
LOGS_DB_PORT=3306

# Admin Panel Security
JWT_SECRET=ggrp-jwt-secret-key-production-2024
ADMIN_MIN_LEVEL=8
```

### 4. Start Everything

Use the provided startup script:

```bash
start-with-admin.cmd
```

Or manually:

**Terminal 1 - GGRP Server:**
```bash
ragemp-server.exe
```

**Terminal 2 - Admin Panel:**
```bash
cd ggrp-admin
npm run dev
```

## 🔗 Integration Points

### Server-Side Integration

The integration module `admin-panel-integration.ts` has been added to provide:

- **Real-time data sync** between server and admin panel
- **Remote admin commands** (ban, teleport, money management)
- **Live statistics** (online players, vehicles, businesses)
- **Admin action logging** for accountability

### Client Connection

- **Admin Panel:** http://localhost:3000
- **RageMP Server:** localhost:22005
- **Socket.IO:** Port 3001 (for real-time updates)

## 🎯 Features Available

### 📊 Dashboard
- Live server statistics
- Online player count
- Server performance metrics
- Recent admin activity

### 👥 Player Management
- View all registered players
- Search and filter players
- Ban/unban players remotely
- Modify player money and stats
- Teleport to players

### 🚗 Vehicle Management
- View all server vehicles
- Teleport vehicles
- Check ownership
- Monitor vehicle status

### 🏢 Business Management
- View all businesses
- Monitor business performance
- Teleport to business locations
- Check ownership and finances

### 📝 Admin Logging
- All admin actions are logged
- Real-time activity feed
- Audit trail for accountability

## 🔒 Security Features

- **JWT Authentication** for secure access
- **Admin Level Verification** (Level 8+ required)
- **IP Logging** for all admin actions
- **Session Management** with timeouts
- **Database-level security** with prepared statements

## 🛠 Customization

### Adding New Admin Features

1. **Server-side:** Add new CustomEvent handlers in `admin-panel-integration.ts`
2. **Client-side:** Add new API routes in `ggrp-admin/src/app/api/`
3. **UI:** Create new components in `ggrp-admin/src/components/`

### Modifying Admin Permissions

Edit the admin level requirements in:
- `.env` file (`ADMIN_MIN_LEVEL`)
- Individual permission checks in the code

## 📡 Real-time Features

The system provides real-time updates for:
- Player connections/disconnections
- Server statistics
- Admin actions
- Business activities
- Vehicle spawns/despawns

## 🔧 Troubleshooting

### Common Issues

**Database Connection Failed:**
- Verify MySQL/MariaDB is running
- Check database credentials in `.env`
- Ensure GGRP database exists

**Admin Panel Won't Load:**
- Check if port 3000 is available
- Verify Node.js installation
- Run `npm install` in ggrp-admin folder

**Socket.IO Connection Failed:**
- Check if port 3001 is available
- Verify firewall settings
- Check RageMP server logs

**Authentication Failed:**
- Ensure admin has level 8+ in database
- Check JWT secret configuration
- Verify account is not banned

### Log Locations

- **Server Logs:** RageMP server console
- **Admin Panel Logs:** Browser console (F12)
- **Database Logs:** `ggrp_logs` database
- **System Logs:** `log/errorLog.log`

## 📚 API Documentation

### Admin Authentication
```typescript
POST /api/auth/login
{
  "login": "admin_username", 
  "password": "admin_password"
}
```

### Player Management
```typescript
GET /api/players?page=1&limit=50&search=name
POST /api/players/ban
POST /api/players/money
```

### Real-time Events
```typescript
// Listen for server stats
socket.on('server:stats:update', (stats) => {})

// Listen for player updates  
socket.on('player:update', (data) => {})
```

## 🚀 Production Deployment

For production use:

1. **Change default secrets** in `.env`
2. **Set NODE_ENV=production**
3. **Build the admin panel:**
   ```bash
   cd ggrp-admin
   npm run build
   npm start
   ```
4. **Use reverse proxy** (nginx/Apache) for HTTPS
5. **Restrict admin panel access** by IP if needed

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review server and browser console logs  
- Ensure all dependencies are properly installed
- Verify database connectivity and permissions

## 🎉 Enjoy!

Your GGRP Admin Panel is now fully integrated with your RageMP server. You can access it at http://localhost:3000 and start managing your server remotely!
