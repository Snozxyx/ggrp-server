const fs = require('fs');
const path = require('path');

// Vehicle models from your car rental interface
const vehicles = [
    'cruiser', 'bmx', 'tribike', 'faggio2',
    // Add more common GTA V vehicle models
    'adder', 'entity2', 'zentorno', 'vacca', 'bullet',
    'infernus', 'cheetah', 'voltic', 'comet2', 'carbonizzare',
    'banshee', 'sultan', 'elegy2', 'jester', 'turismor',
    'osiris', 't20', 'reaper', 'sheava', 'pfister811',
    'xa21', 'vagner', 'visione', 'cyclone', 'tezeract',
    'taipan', 'entity3', 'tyrant', 'deveste', 'emerus',
    'krieger', 'thrax', 'furia', 'tigon', 'zorrusso'
];

// Create a simple SVG placeholder for each vehicle
const createVehiclePlaceholder = (vehicleName) => {
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="carGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#333;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#666;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="400" height="200" fill="#f0f0f0"/>
  
  <!-- Car body -->
  <rect x="50" y="80" width="300" height="60" rx="10" fill="url(#carGradient)"/>
  
  <!-- Car roof -->
  <rect x="100" y="60" width="200" height="40" rx="20" fill="url(#carGradient)"/>
  
  <!-- Wheels -->
  <circle cx="100" cy="160" r="20" fill="#222"/>
  <circle cx="300" cy="160" r="20" fill="#222"/>
  <circle cx="100" cy="160" r="12" fill="#444"/>
  <circle cx="300" cy="160" r="12" fill="#444"/>
  
  <!-- Headlights -->
  <circle cx="350" cy="100" r="8" fill="#ffeb3b"/>
  <circle cx="350" cy="120" r="8" fill="#ffeb3b"/>
  
  <!-- Vehicle name -->
  <text x="200" y="40" font-family="Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle" fill="#333">${vehicleName.toUpperCase()}</text>
  
  <!-- Placeholder text -->
  <text x="200" y="190" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#666">Vehicle Image Placeholder</text>
</svg>`;
    
    return svgContent;
};

// Ensure vehicles directory exists
const vehiclesDir = path.join(__dirname, 'file-storage-server', 'public', 'files', 'vehicles');
fs.mkdirSync(vehiclesDir, { recursive: true });

console.log('Creating vehicle placeholder images...');

// Create placeholder images for each vehicle
vehicles.forEach(vehicleName => {
    const svgContent = createVehiclePlaceholder(vehicleName);
    const filePath = path.join(vehiclesDir, `${vehicleName.toLowerCase()}.svg`);
    
    fs.writeFileSync(filePath, svgContent, 'utf8');
    console.log(`Created: ${vehicleName}.svg`);
});

// Also create PNG versions using a simple conversion (requires conversion later)
console.log(`\nCreated ${vehicles.length} vehicle placeholder images in SVG format.`);
console.log('Location:', vehiclesDir);
console.log('\nTo convert to PNG format, you can:');
console.log('1. Use online SVG to PNG converters');
console.log('2. Use ImageMagick: convert *.svg *.png');
console.log('3. Use the existing SVG files (browsers support SVG)');

// Create a simple HTML test page to view the vehicles
const testHtml = `<!DOCTYPE html>
<html>
<head>
    <title>Vehicle Images Test</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .vehicle-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
        .vehicle-item { border: 1px solid #ddd; padding: 10px; text-align: center; }
        .vehicle-item img { max-width: 100%; height: auto; }
        h1 { color: #333; }
    </style>
</head>
<body>
    <h1>Vehicle Images Test</h1>
    <div class="vehicle-grid">
        ${vehicles.map(vehicle => `
        <div class="vehicle-item">
            <h3>${vehicle.toUpperCase()}</h3>
            <img src="/files/vehicles/${vehicle.toLowerCase()}.svg" alt="${vehicle}" />
            <br><small>SVG Format</small>
        </div>
        `).join('')}
    </div>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'file-storage-server', 'public', 'vehicles-test.html'), testHtml, 'utf8');
console.log('\nCreated test page: http://localhost:3001/vehicles-test.html');
