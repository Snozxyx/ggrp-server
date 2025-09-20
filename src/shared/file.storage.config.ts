// File Storage Configuration
export const FILE_STORAGE_CONFIG = {
    // File storage server URL (without protocol)
    URL: "localhost:3001",
    
    // Whether to use HTTPS (set to true in production)
    USE_HTTPS: false,
    
    // Get the full URL with protocol
    getFullURL(): string {
        return `${this.USE_HTTPS ? 'https' : 'http'}://${this.URL}`;
    }
};

// Export the URL for backward compatibility
export const FILE_STORAGE_URL = FILE_STORAGE_CONFIG.URL;
