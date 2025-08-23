#!/bin/bash

# webOS deployment script for GG RP Server Interface

echo "Building webOS app..."

# Clean previous builds
rm -rf webos_build webos_app

# Build the webOS version
npm run build:webos

if [ $? -eq 0 ]; then
    echo "✅ webOS app built successfully!"
    echo "📦 App package location: ./webos_app/"
    echo ""
    echo "To install on webOS TV:"
    echo "1. Enable Developer Mode on your LG TV"
    echo "2. Install webOS TV CLI: npm install -g @webosose/ares-cli"
    echo "3. Add your TV: ares-setup-device"
    echo "4. Install app: ares-install ./webos_app --device [your-tv-name]"
    echo "5. Launch app: ares-launch com.ggrp.server --device [your-tv-name]"
    echo ""
    echo "For development:"
    echo "- Run 'npm run dev:webos' for development server"
    echo "- Connect to http://[your-ip]:1234 from webOS TV browser"
else
    echo "❌ Build failed!"
    exit 1
fi