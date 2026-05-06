@echo off
REM Run Frontend Server
REM This script installs deps if needed and starts the Vite dev server

setlocal enabledelayedexpansion

cd /d "%~dp0"

echo.
echo ============================================================
echo Starting Learning Path Generator Frontend
echo ============================================================
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo [1/3] Creating .env file...
    (
        echo VITE_API_URL=http://localhost:8000
    ) > .env
)

REM Install dependencies if node_modules missing
if not exist node_modules (
    echo [2/3] Installing dependencies...
    call npm install
) else (
    echo [2/3] Dependencies already installed.
)

echo.
echo Starting development server...
echo.
echo Frontend URL: http://localhost:5173
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Start the server
call npm run dev
