// Test signature URL generation
const { FILE_STORAGE_CONFIG } = require("./src/shared/file.storage.config");

function getSignatureURL(document) {
    const DEFAULT_SELECTED_LANG = 'en';
    const testServer = false;
    return `${FILE_STORAGE_CONFIG.getFullURL()}/files/signatures/${DEFAULT_SELECTED_LANG}/${testServer ? "test_" : ""}${document}.png`
}

// Test signature URLs
const testDocuments = ['passport', 'idcard', 'license', 'certificate'];

console.log('Testing signature URL generation:');
testDocuments.forEach(doc => {
    const url = getSignatureURL(doc);
    console.log(`${doc}: ${url}`);
});

console.log('\nActual uploaded file URL:');
console.log('test_upload: http://localhost:3001/files/signatures/en/test_upload.png');
