# webOS TV Deployment Guide

This guide explains how to deploy the GG RP Server Interface to LG webOS TVs (version 6.10.75 and later).

## Prerequisites

1. **LG webOS TV** with developer mode enabled
2. **Node.js** (version 12 or later)
3. **webOS TV CLI** tools: `npm install -g @webosose/ares-cli`

## Quick Start

### 1. Build for webOS
```bash
npm run build:webos
```

### 2. Set up your TV
```bash
# Enable Developer Mode on your LG TV (Settings > General > Developer Mode)
# Note your TV's IP address

# Add your TV to the CLI
ares-setup-device
# Follow prompts to add your TV
```

### 3. Deploy to TV
```bash
# Install the app
ares-install ./webos_app --device [your-tv-name]

# Launch the app
ares-launch com.ggrp.server --device [your-tv-name]
```

## Development

### Run development server
```bash
npm run dev:webos
```
Then navigate to `http://[your-computer-ip]:1234` on your TV's browser.

### webOS-specific features

- **Remote Control Navigation**: Full support for LG Magic Remote
- **TV-safe Areas**: Content automatically adjusted for TV displays
- **Focus Management**: Proper focus indication for remote control
- **Optimized Scaling**: UI elements sized appropriately for TV viewing distance

### File Structure

- `appinfo.json` - webOS app configuration
- `src/cef/index-webos.html` - webOS-specific HTML entry point
- `src/cef/index-webos.tsx` - webOS initialization and remote control handling
- `src/cef/styles/webos.sass` - TV-specific styling
- `deploy-webos.sh` - Deployment script

## webOS TV API Features

The app includes support for:
- Remote control navigation (arrow keys, OK/Enter, Back)
- TV service integration
- App lifecycle management
- Device information access

## Troubleshooting

### Common Issues

1. **App won't install**: Ensure Developer Mode is enabled on TV
2. **Remote control not working**: Check focus styles are applied
3. **Content too small**: Verify webOS styles are being loaded
4. **Network issues**: Ensure TV and development machine are on same network

### Debug Mode

For debugging on TV:
```bash
ares-inspect com.ggrp.server --device [your-tv-name]
```

This opens Chrome DevTools for remote debugging.

## Build Configuration

The webOS build includes:
- Browser compatibility for webOS 6.0+
- TV-safe area considerations
- Remote control event handling
- Optimized asset loading
- No source maps for production

## App Permissions

The app requests these webOS permissions:
- `tv.webos.service.ime` - Input method support
- `tv.webos.service.webappmanager` - App lifecycle management

## Supported webOS Versions

- webOS 6.0+ (minimum)
- Optimized for webOS 6.10.75
- Compatible with LG TV models 2021 and later