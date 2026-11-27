@echo off
title LostLoop server
cd /d "%~dp0"
if exist "D:\node22\node.exe" set "PATH=D:\node22;%PATH%"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js 22 or newer from https://nodejs.org and run this file again.
  pause
  exit /b 1
)
if exist node_modules\better-sqlite3 rmdir /s /q node_modules
if not exist node_modules\express\package.json (
  echo Installing dependencies, please wait...
  call npm install
)
start "" http://localhost:3000
call npm start
pause
