@echo off
title GGRP Server with Admin Panel

echo ===============================================
echo         GGRP Server and Admin Panel
echo ===============================================
echo.

echo Starting GGRP RageMP Server...
start "GGRP Server" cmd /k "cd /d D:\RageMP\ggrp-server && ragemp-server.exe"

echo Waiting for server to initialize...
timeout /t 10 /nobreak > nul

echo Starting Admin Panel...
start "GGRP Admin Panel" cmd /k "cd /d D:\RageMP\ggrp-server\ggrp-admin && npm run dev"

echo.
echo ===============================================
echo Both services are starting up!
echo.
echo Server will be available at: localhost:22005
echo Admin Panel will be available at: http://localhost:3000
echo.
echo Close this window to stop monitoring.
echo ===============================================
echo.

pause
