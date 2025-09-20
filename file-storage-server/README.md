# GGRP File Storage Server

A dedicated file storage server for the GGRP game server to handle signatures, business images, home interiors, and animations.

## Features

- 📁 Static file serving for game assets
- 🔄 File upload/download functionality
- 🗂️ Organized directory structure
- 🔍 File listing and info endpoints
- 🗑️ File deletion capabilities
- 🌐 CORS enabled for cross-origin requests
- 🚗 Vehicle image hosting

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **For development (with auto-reload):**
   ```bash
   npm run dev
   ```

The server will start on port 3001 by default.

## API Endpoints

### Health Check
- `GET /health` - Check if server is running

### File Access
- `GET /files/signatures/{lang}/{filename}` - Get signature files
- `GET /files/business/{filename}` - Get business images  
- `GET /files/homes/{filename}` - Get home interior images
- `GET /files/vehicles/{filename}` - Get vehicle images
- `GET /files/anims/{filename}` - Get animation files

### File Management
- `POST /upload` - Upload a file
- `POST /signature/load` - Upload signature (CEF compatible endpoint)
- `GET /info/{type}/{filename}` - Get file information
- `GET /list/{type}` - List files of a specific type
- `DELETE /delete/{type}/{filename}` - Delete a file

### Upload Parameters
- `type`: signature, business, home, vehicle, anim
- `lang`: Language code (for signatures only)
- `prefix`: Optional prefix for filename (e.g., "test_")
- `name`: Custom filename (without extension)

### Signature Upload Parameters (CEF Compatible)
- `lang`: Language code
- `id`: User ID
- `code`: Signature code
- `document_name`: Document filename with extension

## Directory Structure

```
file-storage-server/
├── public/
│   └── files/
│       ├── signatures/
│       │   ├── en/
│       │   ├── ru/
│       │   └── de/
│       ├── business/
│       ├── homes/
│       ├── vehicles/
│       └── anims/
├── server.js
├── package.json
└── README.md
```

## Usage Examples

### Upload a signature
```bash
curl -X POST \
  -F "file=@signature.png" \
  "http://localhost:3001/upload?type=signature&lang=en&prefix=test_&name=document1"
```

### Upload a vehicle image
```bash
curl -X POST \
  -F "file=@adder.png" \
  "http://localhost:3001/upload?type=vehicle&name=adder"
```

### Upload a business image
```bash
curl -X POST \
  -F "file=@business.png" \
  "http://localhost:3001/upload?type=business&name=123"
```

### List vehicle files
```bash
curl "http://localhost:3001/list/vehicle"
```

### List files
```bash
curl "http://localhost:3001/list/business"
```

## Environment Variables

- `PORT` - Server port (default: 3001)

## File Types Supported

- Images: `.jpg`, `.jpeg`, `.png`, `.gif`
- Videos: `.webm`, `.mp4`, `.mov`

## File Size Limit

Maximum file size: 50MB

## Security Notes

- File uploads are restricted to image and video formats
- CORS is enabled for development - configure appropriately for production
- Consider adding authentication for upload/delete operations in production

## Integration with GGRP

Update your `FILE_STORAGE_URL` in the GGRP server configuration to point to this server:

```typescript
// In your config
const FILE_STORAGE_URL = "localhost:3001";
```

The existing CEF functions will work seamlessly:
- `getSignatureURL(document)` → `http://localhost:3001/files/signatures/{lang}/{prefix}{document}.png`
- `getBusinessURL(id)` → `http://localhost:3001/files/business/{prefix}{id}.png`
- `getHomeURL(interior)` → `http://localhost:3001/files/homes/{interior}.png`
- `getVehicleURL(model)` → `http://localhost:3001/files/vehicles/{model}.png`
- `getAnimsURL(animName)` → `http://localhost:3001/files/anims/animations.list.{animName}.webm`
- `saveSignature(file, document)` → `POST http://localhost:3001/signature/load`
