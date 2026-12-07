@echo off
:: BUILD.bat - Rebuild the production version of ERUDIT
:: Run this batch file to create a fresh production build.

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

:: Run the production build
echo Building ERUDIT production build...
echo.
npm run build 2>&1 | find /i "error" >nul
if %errorlevel% neq 0 (
    echo.
    echo Build failed. Please check the output above for errors.
    pause
    exit /b 1
)

echo.
echo Build complete successfully.
echo.
echo Production build located in dist/ folder.
echo Application can be deployed to GitHub Pages.
echo.
pause
exit /b 0