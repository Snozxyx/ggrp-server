// Test the vehicle URL generation
const { FILE_STORAGE_CONFIG } = require("./src/shared/file.storage.config");

function getVehicleURL(model){
    return `${FILE_STORAGE_CONFIG.getFullURL()}/files/vehicles/${model.toLowerCase()}.png`
}

// Test with some vehicle models
const testVehicles = ['adder', 'bmx', 'faggio2', 'cruiser', 'tribike'];

console.log('Testing vehicle URL generation:');
testVehicles.forEach(vehicle => {
    const url = getVehicleURL(vehicle);
    console.log(`${vehicle}: ${url}`);
});

console.log('\nFile storage config:');
console.log('URL:', FILE_STORAGE_CONFIG.URL);
console.log('USE_HTTPS:', FILE_STORAGE_CONFIG.USE_HTTPS);
console.log('Full URL:', FILE_STORAGE_CONFIG.getFullURL());
