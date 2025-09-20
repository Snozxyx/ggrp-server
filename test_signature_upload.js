const fs = require('fs');
const path = require('path');

// Test signature upload functionality
async function testSignatureUpload() {
    try {
        // Test the signature upload endpoint
        const testUrl = 'http://localhost:3001/signature/load?lang=en&id=123&code=test&document_name=test_upload.png';
        
        console.log('Testing signature upload endpoint...');
        console.log('URL:', testUrl);
        
        // Create a simple test image (1x1 PNG)
        const testImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAGA/i4zCwAAAABJRU5ErkJggg==';
        const testImageBuffer = Buffer.from(testImageBase64, 'base64');
        
        // Create form data
        const FormData = require('form-data');
        const form = new FormData();
        form.append('photo', testImageBuffer, {
            filename: 'test.png',
            contentType: 'image/png'
        });
        
        // Make the request
        const response = await fetch(testUrl, {
            method: 'POST',
            body: form,
            headers: form.getHeaders()
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));
        
        const responseText = await response.text();
        console.log('Response body:', responseText);
        
        if (response.ok) {
            console.log('✅ Signature upload test successful');
            
            // Check if file was created
            const expectedPath = path.join(__dirname, 'file-storage-server/public/files/signatures/en/test_upload.png');
            if (fs.existsSync(expectedPath)) {
                console.log('✅ File was created at:', expectedPath);
                
                // Test if file is accessible via HTTP
                const fileUrl = 'http://localhost:3001/files/signatures/en/test_upload.png';
                const fileResponse = await fetch(fileUrl);
                console.log('File access status:', fileResponse.status);
                
                if (fileResponse.ok) {
                    console.log('✅ File is accessible via HTTP at:', fileUrl);
                } else {
                    console.log('❌ File is not accessible via HTTP');
                }
            } else {
                console.log('❌ File was not created at expected path');
            }
        } else {
            console.log('❌ Signature upload test failed');
        }
        
    } catch (error) {
        console.error('Error testing signature upload:', error);
    }
}

testSignatureUpload();
