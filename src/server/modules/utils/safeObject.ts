/**
 * Utility functions to safely handle multiplayer objects and prevent "Expired multiplayer object" errors
 */

/**
 * Checks if a player object is valid and exists
 * @param player The player object to check
 * @returns true if the player exists, false otherwise
 */
export function isPlayerValid(player: PlayerMp): boolean {
    return player && mp.players.exists(player);
}

/**
 * Checks if a vehicle object is valid and exists
 * @param vehicle The vehicle object to check
 * @returns true if the vehicle exists, false otherwise
 */
export function isVehicleValid(vehicle: VehicleMp): boolean {
    return vehicle && mp.vehicles.exists(vehicle);
}

/**
 * Checks if a user object is valid and its player property exists
 * @param user The user object to check
 * @returns true if the user and its player property exist, false otherwise
 */
export function isUserValid(user: any): boolean {
    return user && user.player && mp.players.exists(user.player);
}

/**
 * A safer version of setTimeout that catches any errors in the callback
 * @param callback The function to call after the timeout
 * @param ms The timeout duration in milliseconds
 * @param args Arguments to pass to the callback function
 * @returns A timeout handle
 */
export function safeTimeout(callback: Function, ms: number, ...args: any[]): any {
    return setTimeout(() => {
        try {
            callback(...args);
        } catch (e) {
            console.error('Error in setTimeout callback:', e);
        }
    }, ms);
}
