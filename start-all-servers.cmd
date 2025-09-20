@echo off
echo ===============================================
echo      GGRP Server Startup Script
echo ===============================================
echo.

echo Starting File Storage Server...
start "File Storage Server" cmd /k "cd /d d:\RageMP\ggrp-server\file-storage-server && npm start"

echo Waiting 3 seconds for file storage server to initialize...
timeout /t 3 /nobreak >nul

echo.
echo Starting Main GGRP Server...
cd /d "d:\RageMP\ggrp-server"

REM Check if you have a start script, otherwise use the .exe
if exist "start-with-admin.cmd" (
    call "start-with-admin.cmd"
) else if exist "ragemp-server.exe" (
    start "GGRP Main Server" "ragemp-server.exe"
) else (
    echo Main server executable not found!
    echo Please check your server files.
    pause
)

echo.
echo ===============================================
echo   Both servers should now be running:
echo   - File Storage: http://localhost:3001
echo   - Main Server: Running in separate window
echo ===============================================
pause
