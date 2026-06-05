@echo off
title Student To-Do & Notes App Runner
echo =================================================================
echo        🎓 STUDENT TO-DO LIST & NOTES APPLICATION RUNNER
echo =================================================================
echo.

:: 1. Verify Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed on this system!
    echo Please download and install Node.js (v20 or higher) from:
    echo https://nodejs.org/
    echo.
    pause
    exit /b
)

echo [INFO] Node.js environment detected successfully.

:: 2. Check and install package dependencies
if not exist node_modules (
    echo [INFO] First-time setup: node_modules folder not found.
    echo [INFO] Installing required packages. Please wait, this might take a minute...
    echo.
    call npm install
    echo.
    echo [INFO] Package installations complete!
) else (
    echo [INFO] Dependencies are already installed. Skipping npm install.
)

echo.
echo [INFO] Starting Next.js development server...
echo [INFO] The application will open in your default browser shortly...
echo.

:: 3. Open local website in default browser after 3 seconds
timeout /t 3 /nobreak >nul
start http://localhost:3000

:: 4. Start Next.js development server
call npm run dev

pause
