const fs = require('fs');
const path = require('path');

console.log('Reading SQL file...');

// Read the SQL file
const sqlContent = fs.readFileSync('ggrplatest.sql', 'utf8');

console.log('Extracting dress data...');

// Find the dress_entity INSERT section
const lines = sqlContent.split('\n');
let startIndex = -1;
let endIndex = -1;

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('INSERT INTO `dress_entity`')) {
        startIndex = i + 1; // Start from the next line after INSERT
        console.log('Found dress_entity INSERT at line', i + 1);
        break;
    }
}

if (startIndex === -1) {
    console.error('Could not find dress_entity INSERT statement');
    process.exit(1);
}

// Find where the dress data ends (before the next table)
for (let i = startIndex; i < lines.length; i++) {
    if (lines[i].includes('CREATE TABLE') || lines[i].includes('-- --------------------------------------------------------')) {
        endIndex = i;
        console.log('Found end of dress data at line', i + 1);
        break;
    }
}

if (endIndex === -1) {
    console.error('Could not find end of dress data');
    process.exit(1);
}

// Extract the VALUES section
const dressLines = lines.slice(startIndex, endIndex);
const valuesText = dressLines.join('\n');

console.log('Parsing dress records...');

// Parse individual records with proper handling of escaped JSON
const dressItems = [];
const recordPattern = /\((\d+),\s*'([^']*(?:''[^']*)*)',\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*(-?\d+),\s*(\d+),\s*(\d+),\s*'([^']*(?:''[^']*)*?)'\)/g;

let match;
while ((match = recordPattern.exec(valuesText)) !== null) {
    const [, id, name, price, category, male, forCreate, forBox, forMedia, forBattlePass, donateBlock, datas] = match;
    
    // Parse the datas JSON - handle SQL escaping
    let dataArray = [];
    if (datas && datas.trim() !== '') {
        try {
            // SQL escapes backslashes and quotes - need to unescape them
            let unescapedData = datas
                .replace(/\\\\/g, '\\')  // Unescape backslashes
                .replace(/\\"/g, '"')    // Unescape quotes
                .replace(/''/g, "'");    // Unescape single quotes
            
            dataArray = JSON.parse(unescapedData);
        } catch (e) {
            console.log(`Warning: Invalid JSON for item ${id} (${name}):`, e.message);
            console.log('Original data:', datas.substring(0, 200) + '...');
            
            // Try alternative unescaping
            try {
                let altData = datas.replace(/\\"/g, '"').replace(/''/g, "'");
                dataArray = JSON.parse(altData);
                console.log(`Successfully parsed with alternative method for item ${id}`);
            } catch (e2) {
                console.log(`Failed alternative parsing for item ${id}`);
                dataArray = [];
            }
        }
    }
    
    const item = {
        id: parseInt(id),
        name: name.replace(/''/g, "'"), // Unescape single quotes
        category: parseInt(category),
        male: parseInt(male),
        data: dataArray
    };
    
    dressItems.push(item);
}

console.log(`Successfully parsed ${dressItems.length} dress items`);

// Backup the old file
if (fs.existsSync(path.join('client_packages', 'dress.json.js'))) {
    fs.copyFileSync(
        path.join('client_packages', 'dress.json.js'),
        path.join('client_packages', 'dress.json.js.backup')
    );
    console.log('Backed up existing dress.json.js to dress.json.js.backup');
}

// Write the new JSON file
const jsonContent = `global.dressstatic = ${JSON.stringify(dressItems)}`;

fs.writeFileSync(path.join('client_packages', 'dress.json.js'), jsonContent, 'utf8');

console.log('Successfully generated new dress.json.js');
console.log('Total items:', dressItems.length);
console.log('Items with valid data:', dressItems.filter(item => item.data && item.data.length > 0).length);
console.log('Items without data:', dressItems.filter(item => !item.data || item.data.length === 0).length);

// Show some sample items
console.log('\nSample items:');
for (let i = 0; i < Math.min(3, dressItems.length); i++) {
    const item = dressItems[i];
    console.log(`- ID ${item.id}: "${item.name}" (category: ${item.category}, male: ${item.male}, data items: ${item.data.length})`);
    if (item.data.length > 0) {
        console.log(`  Data preview:`, JSON.stringify(item.data[0]).substring(0, 100) + '...');
    }
}
