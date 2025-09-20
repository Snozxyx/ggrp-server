const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const vehiclesDir = './file-storage-server/public/files/vehicles';

async function convertSvgToPng() {
    try {
        const files = fs.readdirSync(vehiclesDir);
        
        // Find all SVG files
        const svgFiles = files.filter(file => file.endsWith('.svg'));
        
        console.log(`Found ${svgFiles.length} SVG files to convert:`);
        svgFiles.forEach(file => console.log(`- ${file}`));
        
        for (const svgFile of svgFiles) {
            const svgPath = path.join(vehiclesDir, svgFile);
            const pngFile = svgFile.replace('.svg', '.png');
            const pngPath = path.join(vehiclesDir, pngFile);
            
            try {
                console.log(`Converting ${svgFile} to ${pngFile}...`);
                
                // Read SVG content
                const svgBuffer = fs.readFileSync(svgPath);
                
                // Convert SVG to PNG using Sharp
                await sharp(svgBuffer)
                    .png()
                    .toFile(pngPath);
                
                console.log(`✓ Successfully converted ${svgFile} to ${pngFile}`);
                
                // Remove the original SVG file
                fs.unlinkSync(svgPath);
                console.log(`✓ Removed original ${svgFile}`);
                
            } catch (error) {
                console.error(`✗ Failed to convert ${svgFile}:`, error.message);
            }
        }
        
        // Also convert the fake PNG files that are actually SVG
        console.log('\nChecking for fake PNG files (actually SVG content)...');
        const pngFiles = files.filter(file => file.endsWith('.png') && !file.includes('_light'));
        
        let fakeCount = 0;
        for (const pngFile of pngFiles) {
            const pngPath = path.join(vehiclesDir, pngFile);
            
            try {
                const content = fs.readFileSync(pngPath, 'utf8');
                
                // Check if it's actually SVG content
                if (content.includes('<svg') && content.includes('xmlns="http://www.w3.org/2000/svg"')) {
                    console.log(`Found fake PNG (actually SVG): ${pngFile}`);
                    fakeCount++;
                    
                    // Convert the SVG content to proper PNG
                    const svgBuffer = Buffer.from(content, 'utf8');
                    
                    await sharp(svgBuffer)
                        .png()
                        .toFile(pngPath + '.temp');
                    
                    // Replace the original file
                    fs.renameSync(pngPath + '.temp', pngPath);
                    
                    console.log(`✓ Converted fake PNG ${pngFile} to proper PNG`);
                }
            } catch (error) {
                // If we can't read it as text, it's probably already a real PNG
                continue;
            }
        }
        
        console.log(`\n✓ Conversion complete!`);
        console.log(`✓ Converted ${fakeCount} fake PNG files to proper PNG format`);
        
    } catch (error) {
        console.error('Error during conversion:', error);
    }
}

convertSvgToPng();
