@echo off
REM Run Backend Server
REM This script creates venv if missing, installs deps, and starts the FastAPI backend

setlocal enabledelayedexpansion

cd /d "%~dp0"

echo.
echo ============================================================
echo Starting Learning Path Generator Backend
echo ============================================================
echo.

REM Create virtual environment if missing
if not exist venv (
    echo [1/3] Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo [2/3] Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo [3/3] Checking dependencies...
python -m pip install -r requirements.txt >nul 2>&1

echo.
echo Starting server...
echo.
echo Backend API:       http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Start the server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
