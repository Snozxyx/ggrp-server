# PowerShell script to test signature upload
$uri = "http://localhost:3001/signature/load?lang=en&id=123&code=test&document_name=test_upload.png"

# Create a simple 1x1 PNG image
$pngBytes = [System.Convert]::FromBase64String("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAGA/i4zCwAAAABJRU5ErkJggg==")

# Save to a temporary file
$tempFile = [System.IO.Path]::GetTempFileName() + ".png"
[System.IO.File]::WriteAllBytes($tempFile, $pngBytes)

Write-Host "Testing signature upload..."
Write-Host "URL: $uri"
Write-Host "Temp file: $tempFile"

try {
    # Use Invoke-WebRequest to upload the file
    $response = Invoke-WebRequest -Uri $uri -Method Post -InFile $tempFile -ContentType "multipart/form-data"
    
    Write-Host "✅ Upload successful!"
    Write-Host "Status: $($response.StatusCode)"
    Write-Host "Response: $($response.Content)"
    
    # Test if the file is accessible
    $fileUrl = "http://localhost:3001/files/signatures/en/test_upload.png"
    $fileResponse = Invoke-WebRequest -Uri $fileUrl -Method Head
    
    if ($fileResponse.StatusCode -eq 200) {
        Write-Host "✅ File is accessible at: $fileUrl"
    } else {
        Write-Host "❌ File is not accessible"
    }
    
} catch {
    Write-Host "❌ Upload failed!"
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response body: $responseBody"
    }
} finally {
    # Clean up temp file
    if (Test-Path $tempFile) {
        Remove-Item $tempFile -Force
    }
}
