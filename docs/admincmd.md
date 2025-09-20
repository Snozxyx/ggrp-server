# Admin Commands Reference - GGWORLD RageMP Server

## 📋 Table of Contents

- [Permission Levels](#-permission-levels)
- [Basic Commands](#-basic-commands)
- [Player Management](#-player-management)
- [Punishment Commands](#-punishment-commands)
- [Teleportation Commands](#-teleportation-commands)
- [Vehicle Commands](#-vehicle-commands)
- [Economy Commands](#-economy-commands)
- [Server Management](#-server-management)
- [Debug & Testing](#-debug--testing)
- [Advanced Commands](#-advanced-commands)

## 🔑 Permission Levels

The admin system uses a hierarchical permission structure from level 1 to 6:

| Level | Role | Permissions |
|-------|------|-------------|
| **1** | Helper | Basic player assistance, voice/chat mute, warnings |
| **2** | Moderator | Kick, ban players, user warnings, account bans |
| **3** | Admin | Item management, faction control, money editing |
| **4** | Senior Admin | Advanced user editing, unwarn, admin mode |
| **5** | Head Admin | Admin level management, server configuration |
| **6** | Super Admin | Full server control, super commands, system management |

---

## 🎯 Basic Commands

### General Admin Commands

#### `/a <message>`
- **Permission**: Admin Level 1+
- **Description**: Send message to admin chat
- **Usage**: `/a Need assistance with player ID 123`
- **Note**: Only visible to other online administrators

#### `/admins`
- **Permission**: Admin Level 1+
- **Description**: List all online administrators
- **Usage**: `/admins`
- **Output**: Shows admin name, ID, and level

#### `/helpers`
- **Permission**: Admin Level 1+ or Helper status
- **Description**: List all online helpers
- **Usage**: `/helpers`

#### `/adminmode`
- **Permission**: Admin Level 4+
- **Description**: Toggle admin invisibility mode (alpha transparency)
- **Usage**: `/adminmode`
- **Effect**: Makes admin partially transparent (alpha 128/255)

#### `/adminPanel`
- **Permission**: Varies by action
- **Description**: Advanced admin panel for bulk actions
- **Usage**: `/adminPanel <task> <ids> <time_unit> <time_amount> <reason>`
- **Tasks**: ban, aban, jail, cmute, vmute
- **Example**: `/adminPanel ban 123,456,789 d 7 Rule violation`

---

## 👥 Player Management

### Player Information & Control

#### `/d <player_id> <message>`
- **Permission**: Admin Level 1+
- **Description**: Send private direct message to player
- **Usage**: `/d 123 Please follow server rules`

#### `/pm <player_id> <message>`
- **Permission**: Admin Level 1+
- **Description**: Send private message to player
- **Usage**: `/pm 123 Hello, how can I help you?`

#### `/sp <player_id>`
- **Permission**: Admin Level 1+
- **Description**: Spectate player (admin surveillance mode)
- **Usage**: `/sp 123`
- **Note**: Enters spectator mode following the target player

#### `/clearplaytime`
- **Permission**: Super Admin (Level 6)
- **Description**: Clear expired playtime records
- **Usage**: `/clearplaytime`
- **Warning**: System maintenance command, use carefully

---

## ⚖️ Punishment Commands

### Banning System

#### `/ban <player_id>`
- **Permission**: Admin Level 2+
- **Description**: Ban player with interactive menu
- **Usage**: `/ban 123`
- **Interface**: Opens ban configuration menu with time and reason options

#### `/aban <player_id>`
- **Permission**: Admin Level 2+
- **Description**: Ban player account (all characters)
- **Usage**: `/aban 123`
- **Effect**: Bans entire account, not just character

#### `/sban <player_id> <end_timestamp> <reason>`
- **Permission**: Super Admin (Level 6)
- **Description**: Super ban with timestamp
- **Usage**: `/sban 123 1640995200 Cheating`
- **Note**: Requires Unix timestamp for end time

#### `/sunban <player_id>`
- **Permission**: Super Admin (Level 6)
- **Description**: Remove ban from player
- **Usage**: `/sunban 123`

#### `/shban <player_id> <end_timestamp> <reason>`
- **Permission**: Super Admin (Level 6)
- **Description**: Hardware ban player
- **Usage**: `/shban 123 1640995200 Multiple violations`

#### `/shunban <player_id>`
- **Permission**: Super Admin (Level 6)
- **Description**: Remove hardware ban
- **Usage**: `/shunban 123`

### Kick Commands

#### `/kick <player_id> <reason>`
- **Permission**: Admin Level 1+ (jail permission)
- **Description**: Kick player from server
- **Usage**: `/kick 123 AFK in spawn area`
- **Requirement**: Reason must be at least 5 characters

#### `/skick <player_id> <reason>`
- **Permission**: Super Admin (Level 6)
- **Description**: Super kick command
- **Usage**: `/skick 123 Administrative action`

### Jail System

#### `/ajail <player_id> <minutes> <reason>`
- **Permission**: Admin Level 1+ (jail permission)
- **Description**: Jail player in admin prison
- **Usage**: `/ajail 123 30 Rule violation`
- **Location**: Sends player to admin jail (demorgan)

### Mute Commands

#### `/cmute <player_id>`
- **Permission**: Admin Level 1+
- **Description**: Mute player in text chat
- **Usage**: `/cmute 123`
- **Interface**: Opens duration selection menu

#### `/vmute <player_id>`
- **Permission**: Admin Level 1+
- **Description**: Mute player in voice chat
- **Usage**: `/vmute 123`
- **Interface**: Opens duration selection menu

### Warning System

#### `/warn <player_id> <reason>`
- **Permission**: Admin Level 2+
- **Description**: Issue warning to player
- **Usage**: `/warn 123 Breaking RP rules`
- **Effect**: 3 warnings = automatic ban

---

## 🚀 Teleportation Commands

### Player Teleportation

#### `/tp <coordinates>`
#### `/tp <x> <y> <z>`
- **Permission**: Admin Level 1+
- **Description**: Teleport to coordinates
- **Usage**: 
  - `/tp 1000 2000 30`
  - `/tp Los Santos Airport`

#### `/tpm <player_id>`
- **Permission**: Admin Level 1+
- **Description**: Teleport to player
- **Usage**: `/tpm 123`
- **Note**: Cannot teleport to level 6 admins if you're below level 6

#### `/tpveh <vehicle_id>`
- **Permission**: Admin Level 1+
- **Description**: Teleport vehicle to your location
- **Usage**: `/tpveh 456`

#### `/tpped <ped_id>`
- **Permission**: Admin Level 1+
- **Description**: Teleport to NPC/Ped
- **Usage**: `/tpped 789`

---

## 🚗 Vehicle Commands

### Vehicle Management

#### `/veh <model>`
- **Permission**: Admin Level 1+
- **Description**: Spawn vehicle
- **Usage**: `/veh zentorno`
- **Note**: Vehicle spawns at admin location

#### `/dveh <vehicle_id>`
- **Permission**: Admin Level 1+
- **Description**: Delete vehicle
- **Usage**: `/dveh 456`

---

## 💰 Economy Commands

### Money Management

#### Money editing via admin menu
- **Permission**: Admin Level 3+ for money editing
- **Description**: Modify player money through admin panel
- **Access**: Via player management interface
- **Types**: Cash, bank balance, chips

#### VIP System
- **Permission**: Admin Level 6 for VIP issuing
- **Description**: Grant VIP status through admin panel
- **Duration**: Configurable (typically 30 days default)

---

## 🖥️ Server Management

### Time & Environment

#### `/setTime <hour>`
- **Permission**: Admin Level 1+
- **Description**: Set server time
- **Usage**: `/setTime 12`
- **Range**: 0-23 hours

### Name Management

#### `/cname <player_id> <new_name>`
- **Permission**: Admin Level 1+
- **Description**: Change player's character name
- **Usage**: `/cname 123 John_Doe`
- **Format**: Use underscore for spaces

#### `/changeSocialName <old_name> <new_name>`
- **Permission**: Admin Level 1+
- **Description**: Change social club name
- **Usage**: `/changeSocialName OldName NewName`

### Zone Management

#### `/czone <faction_id>`
- **Permission**: Admin Level 1+
- **Description**: Clear faction control zones
- **Usage**: `/czone 5`

#### `/gangzones`
- **Permission**: Admin Level 1+
- **Description**: Show/hide gang territory zones
- **Usage**: `/gangzones`

### Password Management

#### `/resetpassword <login>`
- **Permission**: Admin Level 1+
- **Description**: Reset player account password
- **Usage**: `/resetpassword player_login`
- **Security**: Generates new temporary password

---

## 🔧 Debug & Testing

### Debug Commands

#### `/testdebug`
- **Permission**: Admin Level 1+
- **Description**: Test debug functions
- **Usage**: `/testdebug`
- **Purpose**: Development and testing

#### `/atest`
- **Permission**: Admin Level 1+
- **Description**: Open admin test menu
- **Usage**: `/atest`
- **Content**: Various testing options and server diagnostics

#### `/toggleevlog`
- **Permission**: Admin Level 1+
- **Description**: Toggle event logging
- **Usage**: `/toggleevlog`
- **Effect**: Enables/disables detailed event logging

---

## 🏗️ Advanced Commands

### Item Management

#### `/deleteitems <player_id> <item_id>`
- **Permission**: Admin Level 1+
- **Description**: Delete specific items from player inventory
- **Usage**: `/deleteitems 123 456`
- **Effect**: Removes all instances of item_id from player

### Server Administration

#### Server-specific commands available through admin panel:
- **Player Statistics**: View detailed player information
- **Inventory Management**: Give/remove items
- **Faction Control**: Assign factions and ranks
- **Business Management**: Control business ownership
- **House System**: Manage property ownership
- **Vehicle Control**: Assign/remove vehicles
- **Admin Levels**: Promote/demote administrators

### Super Admin Features (Level 6 Only)

#### System Commands
- **Database Maintenance**: Direct database operations
- **Server Configuration**: Runtime configuration changes
- **Performance Monitoring**: Server resource analysis
- **Bulk Operations**: Mass player management
- **Security Functions**: Advanced anti-cheat controls

---

## 🛡️ Security & Best Practices

### Command Usage Guidelines

1. **Always provide reasons** for punishment actions
2. **Use appropriate punishment levels** (warnings before bans)
3. **Document significant actions** in admin logs
4. **Verify player identity** before major actions
5. **Follow escalation procedures** for serious violations

### Anti-Abuse Measures

- All admin actions are logged with timestamps
- Super admin commands require higher privileges
- Cross-verification required for permanent bans
- Regular audit of admin command usage
- Automatic alerts for suspicious admin activity

### Emergency Commands

#### Server Protection
- Immediate player removal for severe violations
- Mass action capabilities for coordinated attacks
- Emergency server lockdown procedures
- Rapid response team coordination

---

## 📝 Command Syntax Reference

### Common Parameters
- `<player_id>`: Numeric player identifier
- `<reason>`: Text explanation (minimum 5 characters for punishments)
- `<time>`: Duration in minutes/hours/days
- `<coordinates>`: X Y Z position values
- `<model>`: Vehicle or object model name

### Interactive Menus
Many commands open interactive menus for detailed configuration:
- Ban duration and reason selection
- Player management options
- Server configuration panels
- Bulk action confirmations

---

## 🔍 Command Logging

All admin commands are automatically logged with:
- **Timestamp**: Exact time of execution
- **Admin Identity**: Name and ID of executing admin
- **Target Information**: Affected player(s) or objects
- **Action Details**: Complete command parameters
- **Result Status**: Success/failure indication

**Log Location**: Database table and file system logs
**Retention**: Permanent storage for audit purposes
**Access**: Senior admin level and above

---

**Note**: This command reference covers the primary administrative functions. Additional features may be available through the web-based admin panel and specialized interfaces. Always ensure you have appropriate permissions before executing commands, and follow your server's administrative procedures and guidelines.
