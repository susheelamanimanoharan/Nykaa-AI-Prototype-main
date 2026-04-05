@echo off
echo Starting Phantom Stylist Prototype...
cd /d "%~dp0"
call npm install
call npm run dev
pause
