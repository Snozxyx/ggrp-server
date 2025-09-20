import { CustomEvent } from "./custom.event";
import { User } from "./user";
import { system } from "./system";
import { Vehicle } from "./vehicles";
import { business } from "./business";
import { houses } from "./houses";
import { Logs } from "./logs";
import { UserEntity } from "./typeorm/entities/user";

/**
 * GGRP Admin Panel Server Integration
 * This module provides real-time data and remote control capabilities
 * for the web-based admin panel
 */

export class AdminPanelIntegration {
    private static io: any;
    private static connectedAdmins = new Map<string, any>();

    static init() {
        console.log("🔗 Initializing Admin Panel Integration...");
        
        // Set up Socket.IO for admin panel
        this.setupSocketIO();
        
        // Register custom events for admin panel communication
        this.registerEvents();
        
        // Start periodic data broadcasting
        this.startDataBroadcasting();
        
        console.log("✅ Admin Panel Integration initialized");
    }

    private static setupSocketIO() {
        // Using existing Socket.IO setup from custom.event.ts
        // Admin panel will connect on port 3001 as configured
        CustomEvent.register("admin:panel:connect", (adminId: string, socket: any) => {
            this.connectedAdmins.set(adminId, socket);
            console.log(`📱 Admin ${adminId} connected to panel`);
        });

        CustomEvent.register("admin:panel:disconnect", (adminId: string) => {
            this.connectedAdmins.delete(adminId);
            console.log(`📱 Admin ${adminId} disconnected from panel`);
        });
    }

    private static registerEvents() {
        // Real-time server statistics
        CustomEvent.register("admin:panel:get:stats", (player: PlayerMp) => {
            if (!player.user?.isAdminNow(8)) return;
            
            const stats = this.getServerStats();
            CustomEvent.triggerClient(player, "admin:panel:stats:update", stats);
        });

        // Player management events
        CustomEvent.register("admin:panel:player:ban", async (player: PlayerMp, targetId: number, reason: string, duration: number) => {
            if (!player.user?.isAdminNow(8)) return;
            
            const target = User.get(targetId);
            if (!target?.user) return;
            
            // Perform ban using existing admin system
            const banEnd = system.timestamp + duration;
            target.user.entity.ban_end = banEnd;
            target.user.entity.ban_admin = player.user.id;
            target.user.entity.ban_reason = reason;
            target.user.entity.save();
            
            // Log the action
            Logs.new(player.user.account.login, "admin", `Banned player ${target.user.entity.rp_name} for ${duration}s. Reason: ${reason}`);
            
            // Kick the player
            target.kick(`Banned: ${reason}`);
            
            // Notify admin panel
            this.broadcastToAdmins("player:banned", {
                targetId,
                adminName: player.user.entity.rp_name,
                reason,
                duration
            });
        });

        // Vehicle management events
        CustomEvent.register("admin:panel:vehicle:teleport", (player: PlayerMp, vehicleId: number) => {
            if (!player.user?.isAdminNow(6)) return;
            
            const vehicle = Vehicle.get(vehicleId);
            if (!vehicle?.vehicle) return;
            
            Vehicle.teleport(vehicle.vehicle, player.position, player.heading, player.dimension);
            
            Logs.new(player.user.account.login, "admin", `Teleported vehicle ${vehicleId} to their location`);
        });

        // Business management events
        CustomEvent.register("admin:panel:business:teleport", (player: PlayerMp, businessId: number) => {
            if (!player.user?.isAdminNow(6)) return;
            
            const biz = business.get(businessId);
            if (!biz) return;
            
            const pos = biz.positions[0];
            player.user.teleport(pos.x, pos.y, pos.z, 0, biz.dimension);
            
            Logs.new(player.user.account.login, "admin", `Teleported to business ${businessId}`);
        });

        // Money management
        CustomEvent.register("admin:panel:player:money:set", async (player: PlayerMp, targetId: number, amount: number, type: 'cash' | 'bank') => {
            if (!player.user?.isAdminNow(8)) return;
            
            const target = User.get(targetId);
            if (!target?.user) return;
            
            const oldAmount = type === 'cash' ? target.user.money : target.user.bank_money;
            
            if (type === 'cash') {
                target.user.money = amount;
            } else {
                target.user.bank_money = amount;
            }
            
            target.user.save();
            
            Logs.new(player.user.account.login, "admin", `Changed ${target.user.entity.rp_name}'s ${type} from $${oldAmount} to $${amount}`);
            
            this.broadcastToAdmins("player:money:updated", {
                targetId,
                adminName: player.user.name,
                type,
                oldAmount,
                newAmount: amount
            });
        });
    }

    private static getServerStats() {
        const onlinePlayers = mp.players.toArray().filter(p => p.user).length;
        const totalPlayers = UserEntity.count(); // This would need to be async
        const totalVehicles = Vehicle.toArray().length;
        const activeBusinesses = business.data.filter(b => b.userId > 0).length;
        
        return {
            onlinePlayers,
            totalPlayers,
            totalVehicles,
            activeBusinesses,
            cpuUsage: process.cpuUsage(),
            memoryUsage: process.memoryUsage(),
            uptime: process.uptime(),
            timestamp: Date.now()
        };
    }

    private static getRecentActivity(): any[] {
        // Get recent logs for activity feed
        return [
            // This would be populated from actual log data
        ];
    }

    private static startDataBroadcasting() {
        // Broadcast server stats every 30 seconds
        setInterval(() => {
            if (this.connectedAdmins.size > 0) {
                const stats = this.getServerStats();
                this.broadcastToAdmins("server:stats:update", stats);
            }
        }, 30000);

        // Broadcast player count updates every 10 seconds
        setInterval(() => {
            if (this.connectedAdmins.size > 0) {
                const onlineCount = mp.players.toArray().filter(p => p.user).length;
                this.broadcastToAdmins("players:online:update", onlineCount);
            }
        }, 10000);
    }

    private static broadcastToAdmins(event: string, data: any) {
        this.connectedAdmins.forEach((socket, adminId) => {
            try {
                socket.emit(event, data);
            } catch (error) {
                console.error(`Failed to send ${event} to admin ${adminId}:`, error);
                this.connectedAdmins.delete(adminId);
            }
        });
    }

    // Public methods for other modules to use
    static notifyAdmins(message: string, type: 'info' | 'warning' | 'error' = 'info') {
        this.broadcastToAdmins("admin:notification", {
            message,
            type,
            timestamp: Date.now()
        });
    }

    static logAdminAction(admin: any, action: string, details: any) {
        this.broadcastToAdmins("admin:action:logged", {
            adminName: admin.name || admin.login,
            action,
            details,
            timestamp: Date.now()
        });
    }

    // Get connected admin count
    static getConnectedAdminCount(): number {
        return this.connectedAdmins.size;
    }

    // Get online players data for admin panel
    static getOnlinePlayersData() {
        return mp.players.toArray().filter(p => p.user).map(player => ({
            id: player.user.id,
            name: player.user.entity.rp_name,
            level: player.user.entity.level,
            money: player.user.entity.money,
            bank_money: player.user.entity.bank_money,
            position: player.position,
            dimension: player.dimension,
            vehicle: player.vehicle ? {
                id: player.vehicle.id,
                model: player.vehicle.model
            } : null,
            ping: player.ping,
            ip: player.ip
        }));
    }

    // Get vehicles data for admin panel
    static getVehiclesData() {
        return Vehicle.toArray().map(veh => ({
            id: veh.id,
            model: veh.model || 'unknown',
            owner: veh.entity?.owner || null,
            position: veh.position || null,
            dimension: veh.dimension || 0,
            passengers: veh.getOccupants().length || 0,
            locked: veh.locked || false,
            engine: veh.engine || false,
            fuel: veh.entity?.fuel || 0,
            mileage: veh.entity?.mileage || 0
        }));
    }

    // Get businesses data for admin panel
    static getBusinessesData() {
        return business.data.map(biz => ({
            id: biz.id,
            name: biz.name,
            type: biz.type,
            sub_type: biz.sub_type,
            owner: biz.userId,
            money: biz.money,
            tax: biz.tax,
            upgrade: biz.upgrade,
            position: biz.positions[0] || null
        }));
    }
}

// Initialize the integration when server starts
setTimeout(() => {
    AdminPanelIntegration.init();
}, 5000); // Wait for other systems to initialize
