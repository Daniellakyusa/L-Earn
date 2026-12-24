@echo off
echo.
echo  ===================================================
echo   L-Earn Server — starting on http://localhost:5000
echo  ===================================================
echo.
cd /d "%~dp0server"
node server.js
pause
