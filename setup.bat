@echo off
REM Complete Setup for Learning Path Generator
REM This script sets up both frontend and backend

setlocal enabledelayedexpansion

cd /d "%~dp0"

echo.
echo ============================================================
echo Learning Path Generator - Complete Setup
echo ============================================================
echo.

:menu
echo Select what to setup:
echo.
echo 1. Setup Backend Only (Python/FastAPI)
echo 2. Setup Frontend Only (Node.js/React)
echo 3. Setup Both (Backend + Frontend)
echo 4. Quick Start (assumes setup was done before)
echo 5. Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto setup_backend
if "%choice%"=="2" goto setup_frontend
if "%choice%"=="3" goto setup_both
if "%choice%"=="4" goto quick_start
if "%choice%"=="5" goto end
echo Invalid choice. Please try again.
goto menu

:setup_backend
echo.
echo Setting up Backend...
echo.
cd learning-path-backend
call setup_backend.bat
cd ..
echo.
echo Backend setup complete!
pause
goto menu

:setup_frontend
echo.
echo Setting up Frontend...
echo.
cd learning-path-frontend
call setup_frontend.bat
cd ..
echo.
echo Frontend setup complete!
pause
goto menu

:setup_both
echo.
echo Setting up Backend...
echo.
cd learning-path-backend
call setup_backend.bat
cd ..
echo.
echo Setting up Frontend...
echo.
cd learning-path-frontend
call setup_frontend.bat
cd ..
echo.
echo Both setup complete!
echo.
echo You can now start running the application.
pause
goto menu

:quick_start
echo.
echo ============================================================
echo Starting Learning Path Generator
echo ============================================================
echo.
echo You need 2 terminals to run both backend and frontend.
echo.
echo Terminal 1 - Start Backend:
echo   cd learning-path-backend
echo   run_backend.bat
echo.
echo Terminal 2 - Start Frontend:
echo   cd learning-path-frontend
echo   npm run dev
echo.
echo Then open: http://localhost:5173
echo.
pause
goto menu

:end
echo.
echo Thank you for using Learning Path Generator!
echo.
