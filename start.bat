@echo off
TITLE Learning Designer Automation
color 0A

echo.
echo  ==========================================
echo   Learning Designer Automation
echo   AI-powered course development tool
echo  ==========================================
echo.

REM Check for Node.js
where node >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo  ERROR: Node.js is not installed.
    echo.
    echo  Please download and install Node.js from:
    echo  https://nodejs.org  (choose the LTS version)
    echo.
    echo  After installing, run this file again.
    echo.
    pause
    exit /b 1
)

echo  Node.js found:
node --version
echo.

REM Install dependencies if node_modules is missing
IF NOT EXIST "node_modules\" (
    echo  Installing dependencies (first run only, this may take a minute)...
    echo.
    npm install
    IF %ERRORLEVEL% NEQ 0 (
        echo.
        echo  ERROR: Failed to install dependencies.
        echo  Try running: npm install
        echo.
        pause
        exit /b 1
    )
    echo.
    echo  Dependencies installed successfully.
    echo.
)

REM Build the app if .next is missing
IF NOT EXIST ".next\" (
    echo  Building application (first run only, this may take a minute)...
    echo.
    npm run build
    IF %ERRORLEVEL% NEQ 0 (
        echo.
        echo  ERROR: Build failed.
        echo  Try running: npm run build
        echo.
        pause
        exit /b 1
    )
    echo.
    echo  Build successful.
    echo.
)

echo  Starting Learning Designer Automation...
echo.
echo  The app will open in your browser at http://localhost:3000
echo  To stop the app, close this window.
echo.

REM Open browser after a short delay, then start server
start /b cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000"
npm run start
