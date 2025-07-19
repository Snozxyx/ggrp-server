# GGWORLD - RageMP Roleplay Server

[![Version](https://img.shields.io/badge/version-2.1.2-blue.svg)](https://github.com)
[![License](https://img.shields.io/badge/license-ISC-green.svg)](LICENSE)
[![RageMP](https://img.shields.io/badge/RageMP-Compatible-red.svg)](https://rage.mp)

A comprehensive Grand Theft Auto V multiplayer roleplay server built on the RageMP platform, featuring advanced systems for immersive roleplay experiences.

## 📋 Table of Contents

- [Features](#-features)
- [System Requirements](#-system-requirements)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Project Structure](#-project-structure)
- [Available Commands](#-available-commands)
- [Development](#-development)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#-license)

## 🌟 Features

### Core Systems
- **User Management**: Registration, authentication, character creation
- **Admin Panel**: Comprehensive administration tools with permission levels (1-6)
- **Economy System**: Money, banking, transactions, donations
- **Inventory System**: Advanced item management with custom items
- **Vehicle System**: Spawn, manage, customize vehicles
- **House System**: Property ownership, garages, interior management
- **Faction System**: Organizations with ranks and permissions

### Advanced Features
- **Real Estate Agency**: Buy/sell properties with garage management
- **Casino Games**: Multiple gambling games and activities
- **Battle Pass**: Seasonal progression system
- **Voice Chat Integration**: In-game voice communication
- **Multi-language Support**: German, Spanish, English, Korean, Polish, Serbian
- **Business System**: Manage various business types
- **Quest System**: Interactive missions and tasks
- **Anti-cheat System**: Server-side protection mechanisms

### Technical Features
- **CEF Interface**: React-based web UI integration
- **TypeORM Database**: MySQL/MariaDB with entity management
- **Discord Integration**: Bot integration for server management
- **Custom Events**: Comprehensive event system
- **Real-time Updates**: Live data synchronization

## 💻 System Requirements

### Server Requirements
- **OS**: Windows Server 2016+ or Linux (Ubuntu 18.04+)
- **CPU**: Intel i5-8400 / AMD Ryzen 5 2600 or better
- **RAM**: 8GB minimum, 16GB recommended
- **Storage**: 10GB SSD space
- **Network**: 1Gbps connection recommended

### Software Dependencies
- **Node.js**: 14.x or higher
- **MySQL/MariaDB**: 8.0+ / 10.3+
- **RageMP Server**: Latest version
- **Git**: For version control

## 🚀 Installation

### 1. Clone Repository
```bash
git clone <repository-url> ggrp-server
cd ggrp-server
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup
1. Create a MySQL/MariaDB database
2. Import the provided SQL schemas:
   ```bash
   mysql -u username -p database_name < server.sql
   mysql -u username -p database_name < logs.sql
   ```

### 4. Configuration
1. Copy and configure database settings:
   ```bash
   cp mysql.json.example mysql.json
   ```
2. Edit `mysql.json` with your database credentials
3. Configure `conf.json` with server settings

### 5. Build Project
```bash
# Development build
npm run dev

# Production build
npm run build
```

### 6. Start Server
```bash
# Windows
@Start.cmd

# Linux
./ragemp-server
```

## ⚙️ Configuration

### Database Configuration (`mysql.json`)
```json
{
  "host": "localhost",
  "port": 3306,
  "username": "your_username",
  "password": "your_password",
  "database": "your_database_name"
}
```

### Server Configuration (`conf.json`)
- Server name, max players, gamemode settings
- Port configuration, announce settings
- Security and anti-cheat options

### Environment Variables
- `NODE_ENV`: Set to 'production' for live server
- Custom environment variables for API keys

## 📁 Project Structure

```
ggrp-server/
├── src/                    # Source code
│   ├── server/            # Server-side TypeScript
│   │   ├── modules/       # Game systems and features
│   │   ├── entities/      # Database entities
│   │   └── index.ts       # Server entry point
│   ├── client/            # Client-side scripts
│   ├── cef/              # React-based UI
│   ├── shared/           # Shared utilities and types
│   └── declaration/      # Type definitions
├── packages/server/       # Compiled server code
├── client_packages/       # Compiled client code
├── maps/                 # Custom map files
├── sounds/              # Audio resources
├── WEB/                 # Web resources
└── logs/                # Server logs
```

## 🎮 Available Commands

### Player Commands
- `/help` - Show available commands
- `/me <action>` - Roleplay action
- `/do <description>` - Environmental description
- `/b <message>` - Out-of-character chat
- `/pm <id> <message>` - Private message

### Admin Commands (See [admincmd.md](admincmd.md))
- `/a <message>` - Admin chat
- `/tp <coordinates>` - Teleport
- `/ban <id> <reason>` - Ban player
- `/kick <id> <reason>` - Kick player
- `/jail <id> <minutes> <reason>` - Jail player
- And 50+ more admin commands...

## 🛠️ Development

### Development Environment
```bash
# Start development with hot reload
npm run dev

# Individual component development
npm run dev:server    # Server only
npm run dev:client    # Client only
npm run dev:cef       # UI only
```

### Building
```bash
# Build all components
npm run build

# Build specific language
npm run build:lang:en   # English
npm run build:lang:de   # German
# ... other languages
```

### Code Style
- TypeScript for type safety
- Consistent naming conventions
- Comprehensive error handling
- Modular architecture

### Database Migrations
- Use TypeORM migrations for schema changes
- Always backup database before migrations
- Test migrations in development first

## 📚 Documentation

- **[Blueprint.md](blueprint.md)** - System architecture and design
- **[TODO.md](todo.md)** - Feature roadmap and known issues
- **[admincmd.md](admincmd.md)** - Complete admin command reference
- **API Documentation** - Available in `/docs` folder
- **Database Schema** - See `server.sql` and entity files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Development Guidelines
- Follow TypeScript best practices
- Write comprehensive tests
- Document new features
- Maintain backward compatibility
- Follow semantic versioning

## 🔧 Troubleshooting

### Common Issues
1. **Database Connection Failed**
   - Check MySQL/MariaDB service status
   - Verify credentials in `mysql.json`
   - Ensure database exists

2. **Build Errors**
   - Clear `node_modules` and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies are installed

3. **Server Won't Start**
   - Check port availability
   - Review `conf.json` settings
   - Check log files in `/logs`

### Performance Optimization
- Monitor server resources
- Optimize database queries
- Use proper caching strategies
- Regular database maintenance

## 📞 Support

- **Discord**: [Server Discord](https://discord.gg/your-discord)
- **Issues**: Use GitHub Issues for bug reports
- **Wiki**: Check project wiki for detailed guides
- **Community**: Join the community forums

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👥 Credits

- **Author**: Snozxyx
- **Contributors**: See [CONTRIBUTORS.md](CONTRIBUTORS.md)
- **RageMP Team**: For the multiplayer platform
- **Community**: For feedback and testing

---

**Note**: This is a roleplay server for Grand Theft Auto V using RageMP. Ensure you comply with RageMP terms of service and applicable laws in your jurisdiction.
