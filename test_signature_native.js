// Test signature upload using native fetch API
const fs = require('fs');

async function testSignatureUploadFetch() {
    try {
        // Create a simple test image
        const testImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAGA/i4zCwAAAABJRU5ErkJggg==';
        const testImageBuffer = Buffer.from(testImageBase64, 'base64');
        
        // Write to a temporary file first
        const tempFilePath = './temp_test_image.png';
        fs.writeFileSync(tempFilePath, testImageBuffer);
        
        console.log('Testing signature upload with native approach...');
        
        const testUrl = 'http://localhost:3001/signature/load?lang=en&id=123&code=test&document_name=test_upload.png';
        console.log('URL:', testUrl);
        
        // Create a file blob
        const fileBuffer = fs.readFileSync(tempFilePath);
        
        // Create FormData manually using boundary
        const boundary = '----formdata-boundary-' + Math.random().toString(36);
        const formData = [];
        
        formData.push(`--${boundary}\r\n`);
        formData.push(`Content-Disposition: form-data; name="photo"; filename="test.png"\r\n`);
        formData.push(`Content-Type: image/png\r\n\r\n`);
        
        const body = Buffer.concat([
            Buffer.from(formData.join(''), 'utf8'),
            fileBuffer,
            Buffer.from(`\r\n--${boundary}--\r\n`, 'utf8')
        ]);
        
        const response = await fetch(testUrl, {
            method: 'POST',
            headers: {
                'Content-Type': `multipart/form-data; boundary=${boundary}`,
                'Content-Length': body.length.toString()
            },
            body: body
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));
        
        const responseText = await response.text();
        console.log('Response body:', responseText);
        
        // Clean up
        fs.unlinkSync(tempFilePath);
        
        if (response.ok) {
            console.log('✅ Signature upload test successful');
            
            // Test file access
            const fileUrl = 'http://localhost:3001/files/signatures/en/test_upload.png';
            const fileResponse = await fetch(fileUrl);
            
            if (fileResponse.ok) {
                console.log('✅ File is accessible at:', fileUrl);
            } else {
                console.log('❌ File is not accessible');
            }
        } else {
            console.log('❌ Signature upload test failed');
        }
        
    } catch (error) {
        console.error('Error testing signature upload:', error);
    }
}

testSignatureUploadFetch();
