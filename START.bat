@echo off
:: START.bat - Launch ERUDIT locally
:: Double-click this batch file to start the application locally.

set "BASE_DIR=%~dp0"
cd "%BASE_DIR%"

:: Check if Node.js is available
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo Error: Node.js is not installed or not in PATH.
    echo Please install Node.js (v20+) from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if dependencies are installed
if not exist node_modules\install-success.txt (
    echo Dependencies not installed. Running npm install...
    npm install 2>&1 | find /i "Error" >nul
    if %errorlevel% neq 0 (
        echo.
        echo Error: npm install failed. Please check the output above.
        pause
        exit /b 1
    )
    type nul > node_modules\install-success.txt
)

:: Run the development server
echo Starting ERUDIT development server...
echo.
echo Application will be available at: http://localhost:5173
echo.
npm run dev 2>&1 | find /i "vite" >nul
exit /b %errorlevel%