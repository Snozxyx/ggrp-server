# 🎮 GGRP Admin Panel

A comprehensive administration panel for GGRP RageMP Roleplay Server management. Built with Next.js, TypeScript, and Tailwind CSS for modern server administration.

[![Next.js](https://img.shields.io/badge/Next.js-14.x-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat-square&logo=mysql)](https://www.mysql.com/)

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

## 🌟 Features

### 👥 **Player Management**
- **Player Overview**: Complete player database with search and filtering
- **Ban System**: Temporary/permanent bans with reason tracking
- **Money Management**: Adjust player cash, bank, and crypto balances
- **Inventory Control**: Add/remove items from player inventories
- **Position Management**: Teleport players and set spawn locations
- **Account Analytics**: Track login patterns and account statistics

### 🚗 **Vehicle System**
- **Vehicle Database**: Complete vehicle registry with ownership tracking
- **Customization Control**: Manage vehicle modifications and tuning
- **Ownership Transfer**: Change vehicle ownership between players
- **Fine Management**: Issue and track vehicle-related fines
- **Insurance Claims**: Handle vehicle insurance and damage claims

### 🏢 **Business & Economy**
- **Business Management**: Monitor all server businesses and their performance
- **Economic Control**: Adjust prices, taxes, and market conditions
- **Transaction Monitoring**: Track money flow and business transactions
- **Catalog Management**: Update business item catalogs and pricing

### 🏠 **Property System**
- **House Management**: Complete property database with upgrades
- **Ownership Control**: Transfer properties and manage access lists
- **Warehouse System**: Monitor storage facilities and inventory
- **Furniture Management**: Control house decorations and modifications

### 👮 **Faction Administration**
- **Faction Overview**: Manage all server factions and organizations
- **Member Control**: Add/remove players from factions
- **Rank Management**: Promote/demote faction members
- **Resource Control**: Manage faction money and assets

### 📊 **Analytics & Monitoring**
- **Real-time Dashboard**: Live server statistics and performance metrics
- **Player Analytics**: Registration trends and activity patterns
- **Economic Reports**: Server economy health and money flow
- **Performance Monitoring**: Server resource usage and optimization

### 🛡️ **Security & Logging**
- **Comprehensive Logging**: Complete audit trail of all admin actions
- **IP Tracking**: Monitor player IP addresses and detect alts
- **Anti-cheat Integration**: Monitor for suspicious player activities
- **Report System**: Handle player reports and complaints

## 🖥️ Screenshots

### Dashboard Overview
![Dashboard](docs/screenshots/dashboard.png)

### Player Management
![Players](docs/screenshots/players.png)

### Vehicle Administration
![Vehicles](docs/screenshots/vehicles.png)

## 🚀 Installation

### Prerequisites

- **Node.js** 18.x or higher
- **MySQL/MariaDB** 8.0+ / 10.3+
- **Git** for version control

### 1. Clone Repository

\`\`\`bash
git clone https://github.com/your-repo/ggrp-admin-panel.git
cd ggrp-admin-panel
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Environment Configuration

Copy the environment template and configure your settings:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` with your database and server details:

\`\`\`env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ggrp

# Admin Panel Configuration
ADMIN_SECRET_KEY=your-secret-key
JWT_SECRET=your-jwt-secret

# RageMP Server Configuration
RAGEMP_SERVER_HOST=localhost
RAGEMP_SERVER_PORT=22005
\`\`\`

### 4. Database Setup

Ensure your GGRP database is running and accessible. The admin panel will connect to your existing GGRP database schema.

### 5. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

The admin panel will be available at `http://localhost:3000`

## ⚙️ Configuration

### Database Connection

The panel connects to your existing GGRP MySQL database. Configure the connection in `.env.local`:

- `DB_HOST`: Database server hostname
- `DB_USER`: Database username
- `DB_PASSWORD`: Database password
- `DB_NAME`: GGRP database name

### Security Settings

- `ADMIN_SECRET_KEY`: Secret key for admin authentication
- `JWT_SECRET`: JSON Web Token secret for session management

### Real-time Features

- `SOCKET_PORT`: Port for Socket.IO real-time updates
- `RAGEMP_SERVER_HOST`: RageMP server hostname for live data

## 🎯 Usage

### Accessing the Admin Panel

1. Navigate to `http://localhost:3000`
2. Log in with your admin credentials
3. Use the sidebar to navigate between different management sections

### Key Features

- **Dashboard**: Overview of server statistics and recent activity
- **Players**: Search, view, and manage player accounts
- **Vehicles**: Monitor and manage all server vehicles
- **Businesses**: Control business operations and economics
- **Houses**: Manage properties and real estate
- **Factions**: Administer player organizations
- **Logs**: Review comprehensive action logs

## 📡 API Documentation

### Player Management

\`\`\`typescript
// Get players with pagination
GET /api/players?page=1&limit=50&search=username

// Ban a player
POST /api/players
{
  "action": "ban",
  "playerId": 123,
  "adminName": "Admin",
  "reason": "Rule violation",
  "duration": 86400
}
\`\`\`

### Vehicle Management

\`\`\`typescript
// Get vehicles
GET /api/vehicles?page=1&limit=50

// Transfer vehicle ownership
POST /api/vehicles
{
  "action": "transfer",
  "vehicleId": 456,
  "newOwnerId": 789
}
\`\`\`

### Dashboard Statistics

\`\`\`typescript
// Get dashboard data
GET /api/dashboard
\`\`\`

## 🛠️ Development

### Project Structure

\`\`\`
ggrp-admin/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── components/         # React components
│   │   ├── ui/            # Base UI components
│   │   ├── layout/        # Layout components
│   │   └── dashboard/     # Dashboard components
│   ├── lib/               # Utilities and database
│   │   ├── database.ts    # Database operations
│   │   └── utils.ts       # Helper functions
│   └── types/             # TypeScript type definitions
├── .env.example           # Environment template
├── tailwind.config.js     # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
\`\`\`

### Technology Stack

- **Frontend**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: Radix UI primitives with custom styling
- **Database**: MySQL with custom query builder
- **Icons**: Lucide React icon library

### Development Commands

\`\`\`bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npm run type-check
\`\`\`

### Contributing Guidelines

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Code Style

- Use **TypeScript** for all components and utilities
- Follow **ESLint** and **Prettier** configurations
- Use **functional components** with React hooks
- Maintain **consistent naming** conventions
- Add **proper TypeScript** interfaces for all props

## 🔒 Security

- **Input Validation**: All user inputs are validated and sanitized
- **SQL Protection**: Prepared statements prevent SQL injection
- **Action Logging**: Complete audit trail of administrative actions
- **Authentication**: Secure JWT-based session management
- **Authorization**: Role-based access control for different admin levels

## 📈 Performance

- **Pagination**: Large datasets are paginated for optimal performance
- **Lazy Loading**: Components load on demand
- **Database Optimization**: Efficient queries with proper indexing
- **Caching**: Strategic caching for frequently accessed data
- **Real-time Updates**: Socket.IO for live data synchronization

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error**
- Verify database credentials in `.env.local`
- Ensure MySQL/MariaDB server is running
- Check network connectivity and firewall settings

**Build Errors**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version compatibility
- Clear `.next` folder and rebuild

**Permission Issues**
- Verify admin user permissions in database
- Check JWT secret configuration
- Review authentication middleware setup

## 📄 License

This project is licensed under the **ISC License** - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support and questions:

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Use GitHub Discussions for questions and feature requests

## 🚀 Deployment

### Production Deployment

1. **Build** the application:
   \`\`\`bash
   npm run build
   \`\`\`

2. **Configure** production environment variables

3. **Start** the production server:
   \`\`\`bash
   npm start
   \`\`\`

### Docker Deployment

\`\`\`dockerfile
# Dockerfile example
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

---

**Built with ❤️ for the GGRP Community**
